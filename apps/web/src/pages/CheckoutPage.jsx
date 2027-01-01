import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, Check, Clock, Lock, MessageCircle, RefreshCw, ShieldCheck, Zap } from 'lucide-react';
import FadeIn from '@/components/FadeIn.jsx';
import Logo from '@/components/Logo.jsx';
import Seo from '@/components/Seo.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';
import { getPackage, includedIn, priceOf, revisionsText, shortName, upworkHint } from '@/data/packages.js';

const LISTED_IN_SUMMARY = 4;
const orderButton = 'w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-2 glow-cyan-subtle bg-[#2874C0] text-white hover:bg-[#185FA5]';

const Panel = ({ title, children }) => (
  <FadeIn y={20}>
    <section className="glass-panel border border-[hsla(var(--primary)/0.15)] rounded-3xl p-6 sm:p-8">
      <h2 className="text-xs font-bold uppercase tracking-widest text-[#85B7EB] mb-5">{title}</h2>
      {children}
    </section>
  </FadeIn>
);

function CheckoutPage() {
  const { slug } = useParams();
  const pkg = getPackage(slug);
  if (!pkg) return <NotFoundPage />;

  const price = priceOf(slug);
  const included = includedIn(pkg);
  const more = included.length - LISTED_IN_SUMMARY;

  const facts = [
    { icon: Clock, label: 'Delivery', value: pkg.delivery },
    pkg.revisions && { icon: RefreshCw, label: 'Revisions', value: revisionsText(pkg) },
    { icon: ShieldCheck, label: 'Payment', value: pkg.upworkLink ? 'On Upwork' : 'Card or bank transfer' },
  ].filter(Boolean);

  const steps = [
    { title: 'Place Your Order', desc: pkg.upworkLink ? `Complete your order securely. ${upworkHint(pkg)}` : 'Fill in the short order form. We email you a payment link.' },
    ...pkg.steps,
  ];

  const promises = [
    { icon: Lock, title: 'Secure Payment', text: pkg.upworkLink ? 'Encrypted checkout on Upwork' : 'With a payment link made for you' },
    { icon: Award, title: 'Quality Guaranteed', text: pkg.revisions ? `${revisionsText(pkg)} included` : 'Original work, made for your brand' },
    { icon: Zap, title: 'Fast Turnaround', text: `Delivered in ${pkg.delivery}` },
  ];

  return (
    <>
      <Seo title={`Order ${pkg.name} — ${price} | Rajput Designs Studio`} noIndex />

      <div className="min-h-screen bg-[#042C53] text-white">
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-[0.06]"
            style={{ background: 'radial-gradient(circle, #378ADD 0%, transparent 70%)' }} />
          <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full opacity-[0.05]"
            style={{ background: 'radial-gradient(circle, #378ADD 0%, transparent 70%)' }} />
        </div>

        <header className="sticky top-0 z-50 glass-panel border-b border-[hsla(var(--primary)/0.1)]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
            <Link
              to="/pricing"
              className="flex items-center gap-2 text-white hover:text-[#85B7EB] transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium uppercase tracking-wider text-sm">Back to Pricing</span>
            </Link>
            <Logo onDark className="h-[42px] w-auto" />
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-24 relative">
          <div className="mb-8 sm:mb-10 p-6 sm:p-8 rounded-3xl glass-panel border border-[hsla(var(--primary)/0.2)] flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="text-5xl sm:text-6xl leading-none select-none" aria-hidden="true">{pkg.icon}</div>
            <div className="flex-1 min-w-0">
              {pkg.badge && (
                <p className="inline-block mb-2 text-xs font-bold uppercase tracking-wider bg-[#2874C0] text-white px-3 py-1 rounded-full">
                  {pkg.badge}
                </p>
              )}
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-tight">
                {shortName(pkg)} <span className="text-[hsl(var(--primary))]">Package</span>
              </h1>
              <p className="text-white/70 mt-1 text-sm sm:text-base font-light">{pkg.tagline}</p>
            </div>
            <div className="sm:text-right shrink-0">
              <div className="text-4xl sm:text-5xl font-black text-[#85B7EB] glow-text-cyan">{price}</div>
              <div className="text-white/70 text-sm mt-1">one-time payment</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
            <div className="flex flex-col gap-8">
              <Panel title="About This Package">
                <p className="text-white/75 leading-relaxed text-base">{pkg.about}</p>
                <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-[hsla(var(--primary)/0.1)]">
                  {facts.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="grid grid-cols-[1.25rem_1fr] gap-x-3 items-center">
                      <dt className="col-start-2 text-white/70 text-xs uppercase tracking-wider">{label}</dt>
                      <dd className="col-start-2 text-white font-semibold text-sm">{value}</dd>
                      <dd className="col-start-1 row-start-1 row-span-2" aria-hidden="true">
                        <Icon className="w-5 h-5 text-[hsl(var(--primary))]" />
                      </dd>
                    </div>
                  ))}
                </dl>
              </Panel>

              <Panel title="What's Included">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-[hsla(var(--primary)/0.15)] border border-[hsla(var(--primary)/0.4)] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#85B7EB]" />
                      </span>
                      <span className="text-white/80 text-sm leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel title="How It Works">
                <ol className="flex flex-col gap-6">
                  {steps.map((step, i) => (
                    <li key={step.title} className="flex gap-5 items-start">
                      <span className="shrink-0 w-10 h-10 rounded-2xl bg-[hsla(var(--primary)/0.1)] border border-[hsla(var(--primary)/0.3)] flex items-center justify-center text-[#85B7EB] font-black text-xs" aria-hidden="true">
                        0{i + 1}
                      </span>
                      <div>
                        <p className="text-white font-bold text-sm mb-1">{step.title}</p>
                        <p className="text-white/70 text-sm font-light leading-relaxed">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Panel>

              <FadeIn y={20}>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {promises.map(({ icon: Icon, title, text }) => (
                    <li key={title} className="flex items-start gap-4 glass-panel border border-[hsla(var(--primary)/0.15)] rounded-2xl p-4">
                      <Icon className="w-5 h-5 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-white font-bold text-sm">{title}</p>
                        <p className="text-white/70 text-xs font-light mt-0.5">{text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>

            <div className="lg:sticky lg:top-28 flex flex-col gap-4">
              <section
                className="rounded-3xl border-2 border-[hsl(var(--primary))] p-6 sm:p-7"
                style={{ background: 'linear-gradient(135deg, rgba(55,138,221,0.08) 0%, rgba(4,44,83,0.95) 100%)' }}
              >
                <h2 className="text-xs font-bold uppercase tracking-widest text-[#85B7EB] mb-5">Order Summary</h2>

                <div className="flex items-center justify-between pb-4 border-b border-[hsla(var(--primary)/0.15)]">
                  <p className="text-white font-bold">{pkg.name}</p>
                  <p className="text-[hsl(var(--primary))] font-black text-xl">{price}</p>
                </div>

                <ul className="my-4 flex flex-col gap-2 text-white/70 text-xs">
                  {included.slice(0, LISTED_IN_SUMMARY).map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="w-3 h-3 text-[#85B7EB] shrink-0" />
                      {item}
                    </li>
                  ))}
                  {more > 0 && <li className="pl-5">+ {more} more included</li>}
                </ul>

                <div className="flex items-center justify-between py-3 border-t border-[hsla(var(--primary)/0.15)] mb-5">
                  <span className="text-white/70 text-sm">Total</span>
                  <span className="text-white font-black text-2xl">{price}</span>
                </div>

                {pkg.upworkLink ? (
                  <a href={pkg.upworkLink} target="_blank" rel="noopener noreferrer" className={orderButton}>
                    <Lock className="w-4 h-4" /> Order on Upwork
                  </a>
                ) : (
                  <Link to={`/order/${slug}`} className={orderButton}>
                    Order Now
                  </Link>
                )}

                <p className="flex items-center justify-center gap-2 mt-3 text-white/70 text-xs">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {pkg.upworkLink ? upworkHint(pkg) : 'We email you a payment link'}
                </p>
              </section>

              <div className="glass-panel border border-[hsla(var(--primary)/0.15)] rounded-2xl p-5 text-center">
                <p className="text-white/70 text-xs mb-3">Have a question before ordering?</p>
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 py-1 text-[#85B7EB] font-bold text-sm uppercase tracking-wider hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Talk to Us First
                </Link>
              </div>

              <div className="glass-panel border border-[hsla(var(--primary)/0.1)] rounded-2xl p-5">
                <p className="text-white/70 text-xs uppercase tracking-wider mb-3">Compare All Packages</p>
                <Link to="/pricing" className="inline-block py-1 text-white/80 hover:text-white text-sm transition-colors">
                  <span aria-hidden="true">→ </span>View all plans &amp; pricing
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default CheckoutPage;
