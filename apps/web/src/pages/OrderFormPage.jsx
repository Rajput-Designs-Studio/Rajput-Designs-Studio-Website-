import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Send } from 'lucide-react';
import FormField from '@/components/FormField.jsx';
import Logo from '@/components/Logo.jsx';
import SendError from '@/components/SendError.jsx';
import Seo from '@/components/Seo.jsx';
import SubmitButton from '@/components/SubmitButton.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';
import { orderQuestions } from '@/data/orderQuestions.js';
import { getPackage, priceOf, refundRule, revisionsText } from '@/data/packages.js';
import { sendEmail } from '@/lib/sendEmail.js';

export default function OrderFormPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [unsent, setUnsent] = useState(null); // text of an order that could not be sent

  const pkg = getPackage(slug);
  if (!pkg) return <NotFoundPage />;

  const price = priceOf(slug);
  const policies = [
    `You pay ${price} before we start.`,
    `Delivery in ${pkg.delivery} after payment.`,
    pkg.revisions && `${revisionsText(pkg)} included.`,
    refundRule,
  ].filter(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { full_name: name, email, brief } = Object.fromEntries(new FormData(e.currentTarget));

    setUnsent(null);
    setSending(true);
    try {
      // The email layout has more fields than this form, so the others get a dash
      await sendEmail({
        from_name: name,
        from_email: email,
        package_name: pkg.name,
        package_price: price,
        business_name: '-',
        whatsapp: '-',
        details: brief,
        notes: '-',
      });
      navigate(`/order-received?pkg=${slug}`);
    } catch {
      setUnsent(`New Order: ${pkg.name} (${price})\n\nName: ${name}\nEmail: ${email}\n\n${brief}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Seo title={`Order ${pkg.name} — Rajput Designs Studio`} noIndex />

      <div className="min-h-screen bg-[#E6F1FB] pb-16">
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#B5D4F4]">
          <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/pricing" className="flex items-center gap-2 text-[#042C53] hover:text-[#185FA5] transition-colors group">
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium uppercase tracking-wider text-sm">Back to Pricing</span>
            </Link>
            <Logo className="h-10 w-auto" />
          </div>
        </header>

        <main className="max-w-xl mx-auto px-4 sm:px-8 pt-4 sm:pt-12">
          <div className="rounded-3xl border border-[#B5D4F4] bg-white shadow-sm overflow-hidden">
            <div className="bg-[#042C53] px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
              <h1 className="text-white font-bold text-lg leading-snug">
                <span className="block text-white/70 text-xs font-normal uppercase tracking-wider">Order</span>
                {pkg.name}
              </h1>
              <span className="text-[#85B7EB] text-3xl font-black">{price}</span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-5 sm:p-8">
              <FormField label="Your Name" name="full_name" required autoComplete="name" />
              <FormField label="Your Email" name="email" type="email" required autoComplete="email" />
              <FormField name="brief" type="textarea" rows={2} required {...orderQuestions[slug]} />

              <div className="rounded-xl bg-[#E6F1FB] px-4 py-3 text-sm text-[#185FA5]">
                <h2 className="font-bold text-[#042C53] mb-1">Our policies</h2>
                <ul className="flex flex-col gap-1">
                  {policies.map((policy) => (
                    <li key={policy} className="flex gap-2">
                      <Check className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {policy}
                    </li>
                  ))}
                </ul>
              </div>

              {unsent && <SendError subject={`New Order: ${pkg.name}`} body={unsent} />}

              <SubmitButton sending={sending} sendingText="Sending Order...">
                <Send className="w-5 h-5" /> Submit Order
              </SubmitButton>

              <p className="text-center text-xs text-[#185FA5]">
                By submitting you accept these policies and our{' '}
                <a href="/privacy-policy" target="_blank" className="font-semibold underline underline-offset-2">
                  privacy policy
                </a>
                . Next, you&apos;ll see how to pay.
              </p>
            </form>
          </div>
        </main>
      </div>
    </>
  );
}
