import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, CreditCard, Mail, MessageCircle } from 'lucide-react';
import Logo from '@/components/Logo.jsx';
import Seo from '@/components/Seo.jsx';
import { getPackage, priceOf, upworkHint } from '@/data/packages.js';
import { EMAIL, socialLinks } from '@/data/site.js';

const payButton = 'w-full py-4 px-4 rounded-xl font-bold uppercase tracking-wider bg-[#2874C0] text-white hover:bg-[#185FA5] transition-all duration-300 flex items-center justify-center gap-2 text-base mb-4 text-center';

const OrderDetails = ({ pkg }) => {
  const price = priceOf(pkg.slug);
  const askForLink = `Hi, I just ordered the ${pkg.name} (${price}). Please send me the payment link.`;
  const steps = [
    pkg.upworkLink
      ? { icon: <CreditCard className="w-5 h-5" />, title: 'Complete Your Payment', desc: `Use the button below to confirm your order. ${upworkHint(pkg)}` }
      : { icon: <CreditCard className="w-5 h-5" />, title: 'We Send Your Payment Link', desc: "You'll get it by email and can pay by card or bank transfer. Please check your spam folder too." },
    { icon: <CheckCircle2 className="w-5 h-5" />, title: 'We Confirm & Start', desc: "Once payment is confirmed, we'll send you a confirmation email and begin work." },
    { icon: <Mail className="w-5 h-5" />, title: 'Receive Your Design', desc: `Your completed design will be delivered within ${pkg.delivery} to your email.` },
  ];

  return (
    <>
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#042C53] mb-5">
          <CheckCircle2 className="w-10 h-10 text-[hsl(var(--primary))]" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-[#042C53] uppercase tracking-tight mb-3">
          Order Received!
        </h1>
        <p className="text-[#185FA5] text-base font-light max-w-sm mx-auto">
          We&apos;ve received your project details and will review them shortly.
        </p>
      </div>

      <div className="bg-[#042C53] rounded-2xl p-5 mb-5 flex items-center justify-between">
        <div>
          <p className="text-white/70 text-xs uppercase tracking-wider mb-1">Package</p>
          <p className="text-white font-bold text-lg">{pkg.name}</p>
          <div className="flex items-center gap-2 mt-2">
            <Clock className="w-4 h-4 text-white/70" />
            <span className="text-white/70 text-sm">Delivery in {pkg.delivery} after payment</span>
          </div>
        </div>
        <span className="text-[hsl(var(--primary))] text-3xl font-black">{price}</span>
      </div>

      <div className="bg-white rounded-2xl border border-[#B5D4F4] p-6 mb-5 shadow-sm">
        <h2 className="text-sm font-bold text-[#042C53] uppercase tracking-wider mb-4">What Happens Next</h2>
        <ol className="flex flex-col gap-4">
          {steps.map((step) => (
            <li key={step.title} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#E6F1FB] flex items-center justify-center text-[hsl(var(--primary))]">
                {step.icon}
              </div>
              <div>
                <p className="font-semibold text-[#042C53] text-sm">{step.title}</p>
                <p className="text-[#185FA5] text-xs font-light mt-0.5">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {pkg.upworkLink ? (
        <a href={pkg.upworkLink} target="_blank" rel="noopener noreferrer" className={payButton}>
          <CreditCard className="w-5 h-5" /> Order {price} on Upwork
        </a>
      ) : (
        <a href={`${socialLinks.WhatsApp}?text=${encodeURIComponent(askForLink)}`} target="_blank" rel="noopener noreferrer" className={payButton}>
          <MessageCircle className="w-5 h-5" /> Get the link on WhatsApp
        </a>
      )}
    </>
  );
};

// Opened without an order, for example from an old bookmark. Shows no payment link, because we can't know the package.
const NoOrder = () => (
  <div className="text-center mb-8">
    <h1 className="text-3xl sm:text-4xl font-black text-[#042C53] uppercase tracking-tight mb-3">
      No Package Selected
    </h1>
    <p className="text-[#185FA5] text-base max-w-sm mx-auto mb-8">
      Already sent us an order? We have it — just contact us for your payment link. Otherwise, please choose a package first.
    </p>
    <Link
      to="/pricing"
      className="inline-block py-4 px-8 rounded-xl font-bold uppercase tracking-wider bg-[#2874C0] text-white hover:bg-[#185FA5] transition-all duration-300"
    >
      See Packages
    </Link>
  </div>
);

export default function OrderReceivedPage() {
  const [params] = useSearchParams();
  const pkg = getPackage(params.get('pkg'));

  return (
    <>
      <Seo title="Order Received — Rajput Designs Studio" noIndex />

      <div className="min-h-screen bg-[#E6F1FB] flex flex-col">
        <header className="bg-white/90 backdrop-blur-md border-b border-[#B5D4F4]">
          <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-[#042C53] hover:text-[#185FA5] transition-colors group">
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium uppercase tracking-wider text-sm">Home</span>
            </Link>
            <Logo className="h-10 w-auto" />
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-5 py-16">
          <div className="max-w-lg w-full">
            {pkg ? <OrderDetails pkg={pkg} /> : <NoOrder />}

            <div className="text-center text-sm text-[#185FA5]">
              <p className="mb-1">Have questions?</p>
              <a href={`mailto:${EMAIL}`} className="inline-block py-1 font-semibold hover:underline">
                {EMAIL}
              </a>
              <span className="mx-2">·</span>
              <Link to="/#contact" className="inline-block py-1 font-semibold hover:underline">
                Contact Us
              </Link>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
