import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import FormField from '@/components/FormField.jsx';
import Logo from '@/components/Logo.jsx';
import SendError from '@/components/SendError.jsx';
import Seo from '@/components/Seo.jsx';
import SubmitButton from '@/components/SubmitButton.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';
import { orderQuestions } from '@/data/orderQuestions.js';
import { getPackage, priceOf } from '@/data/packages.js';
import { sendEmail } from '@/lib/sendEmail.js';

export default function OrderFormPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [unsent, setUnsent] = useState(null); // text of an order that could not be sent

  const pkg = getPackage(slug);
  if (!pkg) return <NotFoundPage />;

  const price = priceOf(slug);
  const questions = orderQuestions[slug] || [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    const details = questions
      .filter(({ name }) => values[name])
      .map(({ name }) => `${name.replace(/_/g, ' ').toUpperCase()}: ${values[name]}`)
      .join('\n');
    const whatsapp = values.whatsapp || 'Not provided';
    const notes = values.notes || 'None';

    setUnsent(null);
    setSending(true);
    try {
      await sendEmail({
        from_name: values.full_name,
        from_email: values.email,
        package_name: pkg.name,
        package_price: price,
        business_name: values.business_name,
        whatsapp,
        details,
        notes,
      });
      navigate(`/order-received?pkg=${slug}`);
    } catch {
      setUnsent(`New Order: ${pkg.name} (${price})\n\nName: ${values.full_name}\nEmail: ${values.email}\nBusiness: ${values.business_name}\nWhatsApp: ${whatsapp}\n\nProject Details:\n${details}\n\nNotes: ${notes}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Seo title={`Order ${pkg.name} — Rajput Designs Studio`} noIndex />

      <div className="min-h-screen bg-[#E6F1FB] pb-24">
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#B5D4F4]">
          <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/pricing" className="flex items-center gap-2 text-[#042C53] hover:text-[#185FA5] transition-colors group">
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium uppercase tracking-wider text-sm">Back to Pricing</span>
            </Link>
            <Logo className="h-10 w-auto" />
          </div>
        </header>

        <main className="max-w-2xl mx-auto px-5 sm:px-8 pt-12">
          <div className="bg-[#042C53] rounded-2xl p-5 mb-8 flex items-center justify-between">
            <div>
              <p className="text-white/70 text-xs uppercase tracking-wider mb-1">Your Selected Package</p>
              <p className="text-white font-bold text-lg">{pkg.name}</p>
              <p className="text-white/70 text-sm mt-1">Delivery: {pkg.delivery}</p>
            </div>
            <span className="text-[hsl(var(--primary))] text-3xl font-black">{price}</span>
          </div>

          <div className="bg-white rounded-3xl border border-[#B5D4F4] p-6 sm:p-8 shadow-sm">
            <h1 className="text-2xl font-black text-[#042C53] uppercase tracking-tight mb-2">Order Form</h1>
            <p className="text-[#185FA5] text-sm mb-8">Fill in your details so we can start your project. We&apos;ll contact you to confirm before starting.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <FormField label="Full Name" name="full_name" required autoComplete="name" placeholder="Your full name" />
              <FormField label="Email Address" name="email" type="email" required autoComplete="email" placeholder="your@email.com" />
              <FormField label="Business / Brand Name" name="business_name" required autoComplete="organization" placeholder="e.g. Al-Noor Traders" />
              <FormField label="WhatsApp Number (optional)" name="whatsapp" type="tel" autoComplete="tel" placeholder="+92 300 1234567" />

              <fieldset className="border-t border-[#B5D4F4] pt-4 min-w-0">
                <legend className="sr-only">Project Details</legend>
                <p className="text-xs font-bold text-[#042C53] uppercase tracking-wider mb-4" aria-hidden="true">Project Details</p>
                <div className="flex flex-col gap-5">
                  {questions.map((question) => <FormField key={question.name} {...question} />)}
                </div>
              </fieldset>

              <FormField label="Additional Notes (optional)" name="notes" type="textarea" placeholder="Anything else we should know about your project..." />

              {unsent && <SendError subject={`New Order: ${pkg.name}`} body={unsent} />}

              <SubmitButton sending={sending} sendingText="Sending Order...">
                <Send className="w-5 h-5" /> Submit Order
              </SubmitButton>

              <p className="text-center text-xs text-[#185FA5]">
                After submitting, you&apos;ll be shown your payment link. We start work once payment is confirmed.
              </p>
            </form>
          </div>
        </main>
      </div>
    </>
  );
}
