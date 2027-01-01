import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import FadeIn from '@/components/FadeIn.jsx';
import FaqList from '@/components/FaqList.jsx';
import ImageSlider from '@/components/ImageSlider.jsx';
import Logo from '@/components/Logo.jsx';
import Seo from '@/components/Seo.jsx';
import { breadcrumbs } from '@/lib/structuredData.js';
import { pricingFaqs } from '@/data/faqs.js';
import { includedIn, packages, priceOf } from '@/data/packages.js';
import { fullUrl } from '@/data/site.js';

const packageList = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Graphic Design Packages',
  url: fullUrl('/pricing'),
  itemListElement: packages.map((pkg, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Service',
      name: pkg.name,
      description: `${pkg.description}. ${includedIn(pkg).join(', ')}.`,
      offers: { '@type': 'Offer', price: String(pkg.price), priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    },
  })),
};

// The line below "Get Started": how this package is paid
const PaymentNote = ({ pkg, className, hover }) =>
  pkg.upworkLink ? (
    <a href={pkg.upworkLink} target="_blank" rel="noopener noreferrer" className={`text-center text-xs py-1 transition-colors ${className} ${hover}`}>
      Already ordered? Pay on Upwork →
    </a>
  ) : (
    <p className={`text-center text-xs py-1 ${className}`}>Pay by card or bank transfer</p>
  );

const SampleLabel = ({ className }) => (
  <span className={`absolute text-[10px] text-white font-semibold uppercase tracking-widest bg-[#031e3d]/80 px-2 py-1 rounded-full pointer-events-none ${className}`}>
    Sample Work
  </span>
);

// Featured package: a wide banner across the whole row
const FeaturedPackage = ({ pkg }) => (
  <div id={pkg.slug} className="scroll-mt-28 bg-[#042C53] border-2 border-[hsl(var(--primary))] glow-cyan rounded-3xl relative overflow-hidden flex flex-col md:flex-row">
    {pkg.badge && (
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-[#2874C0] text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full glow-cyan-subtle z-10 pointer-events-none">
        {pkg.badge}
      </div>
    )}
    <div className="relative w-full md:w-2/5 h-56 md:h-auto shrink-0">
      <div className="absolute inset-0">
        <ImageSlider images={pkg.images} name={`${pkg.name} sample`} sizes="(min-width: 768px) 480px, 90vw" className="h-full bg-[#031E3D]" />
      </div>
      <SampleLabel className="bottom-3 left-4" />
    </div>
    <div className="flex flex-col flex-grow p-6 sm:p-8 md:p-10">
      <div className="text-3xl mb-3" aria-hidden="true">{pkg.icon}</div>
      <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-wider mb-1 text-white">{pkg.name}</h3>
      <p className="text-sm mb-3 text-white/70">{pkg.description}</p>
      <div className="mb-5">
        <span className="text-3xl sm:text-4xl font-black text-[hsl(var(--primary))] glow-text-cyan">{priceOf(pkg.slug)}</span>
        <span className="text-sm font-light ml-1 text-white/70">/ project</span>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 flex-grow">
        {includedIn(pkg).map((item) => (
          <li key={item} className="flex items-start gap-3">
            <Check className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
            <span className="font-light text-sm text-white">{item}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <Link
          to={`/order/${pkg.slug}`}
          className="py-3 px-8 rounded-xl font-bold uppercase tracking-wider transition-all duration-300 text-center bg-[#2874C0] text-white hover:bg-[#185FA5] glow-cyan-subtle"
        >
          Get Started
        </Link>
        <PaymentNote pkg={pkg} className="text-white/80" hover="hover:text-white" />
      </div>
    </div>
  </div>
);

const PackageCard = ({ pkg, eager }) => (
  <div id={pkg.slug} className="scroll-mt-28 h-full flex flex-col p-5 sm:p-7 rounded-3xl relative transition-all duration-300 bg-white/90 border border-[#B5D4F4] hover:border-[hsl(var(--primary))] shadow-sm hover:shadow-md">
    {pkg.badge && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#2874C0] text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full glow-cyan-subtle z-10">
        {pkg.badge}
      </div>
    )}
    <div className="relative -mx-5 sm:-mx-7 -mt-5 sm:-mt-7 mb-5">
      <ImageSlider
        images={pkg.images}
        name={`${pkg.name} sample`}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
        maxHeight={224}
        eager={eager}
        className="h-48 sm:h-56 rounded-t-3xl bg-[#042C53]"
      />
      <SampleLabel className="top-3 left-4" />
    </div>
    <div className="text-3xl mb-3" aria-hidden="true">{pkg.icon}</div>
    <h3 className="text-lg font-bold uppercase tracking-wider mb-1 text-[#042C53]">{pkg.name}</h3>
    <p className="text-xs mb-1 text-[#185FA5]">{pkg.description}</p>
    {pkg.note && <p className="text-xs font-semibold text-[#185FA5] mb-3">{pkg.note}</p>}
    <div className="mb-5">
      <span className="text-2xl sm:text-3xl font-black text-[hsl(var(--primary))] glow-text-cyan">{priceOf(pkg.slug)}</span>
      <span className="text-sm font-light ml-1 text-[#185FA5]">/ project</span>
    </div>
    <ul className="flex flex-col gap-3 mb-6 flex-grow">
      {includedIn(pkg).map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check className="w-4 h-4 text-[hsl(var(--primary))] shrink-0 mt-0.5" />
          <span className="font-light text-sm text-[#185FA5]">{item}</span>
        </li>
      ))}
    </ul>
    {pkg.page && (
      <Link to={pkg.page.to} className="self-start py-1 mb-4 text-sm font-semibold text-[#185FA5] underline underline-offset-4 hover:text-[#042C53]">
        {pkg.page.label}
      </Link>
    )}
    <div className="flex flex-col gap-2">
      <Link
        to={`/order/${pkg.slug}`}
        className="w-full py-3 rounded-xl font-bold uppercase tracking-wider transition-all duration-300 text-center block bg-transparent text-[#042C53] hover:bg-[#2874C0] hover:text-white border border-[hsl(var(--primary))]"
      >
        Get Started
      </Link>
      <PaymentNote pkg={pkg} className="w-full text-[#185FA5]" hover="hover:text-[#042C53]" />
    </div>
  </div>
);

function PricingPage() {
  return (
    <>
      <Seo
        path="/pricing"
        title={`Design Packages & Pricing | Poster ${priceOf('promotion-poster')} · Logo ${priceOf('logo-design')} · Branding ${priceOf('full-branding')} — Rajput Designs Studio`}
        description={`Affordable graphic design packages with transparent pricing. 2 posters ${priceOf('promotion-poster')}, logo design ${priceOf('logo-design')}, menu design ${priceOf('menu-design')}, full branding ${priceOf('full-branding')}. No hidden fees. Order online and get results fast.`}
        data={[packageList, breadcrumbs(['Pricing', '/pricing'])]}
      />

      <div className="min-h-screen bg-[#E6F1FB] text-[#042C53] pb-24">
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#B5D4F4]">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2 text-[#042C53] hover:text-[#185FA5] transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium uppercase tracking-wider text-sm">Back to Home</span>
            </Link>
            <Logo className="h-[45px] w-auto" />
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 pt-16 sm:pt-24">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h1
              className="font-black uppercase tracking-tight leading-[1.1] text-balance mb-4 drop-shadow-md text-center"
              style={{ fontSize: 'clamp(1.8rem, 6vw, 5rem)', letterSpacing: '-0.02em' }}
            >
              <span style={{ color: '#042C53' }}>Pricing </span>
              <span style={{ color: '#378ADD' }}>Plan</span>
            </h1>
            <p className="text-[#185FA5] text-base sm:text-xl font-light">
              Choose the perfect package for your design needs. Clear, upfront pricing with no hidden surprises.
            </p>
          </div>

          <section className="mb-20 sm:mb-32">
            <h2 className="text-center text-2xl md:text-4xl font-black uppercase mb-4 tracking-wide">
              <span style={{ color: '#042C53' }}>Our </span>
              <span style={{ color: '#378ADD' }}>Packages</span>
            </h2>
            <p className="text-center text-[#185FA5] mb-10 sm:mb-16 text-base font-light max-w-2xl mx-auto">
              Clear pricing for every design need — no hidden fees, no guesswork.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {packages.map((pkg, index) => (
                <FadeIn
                  key={pkg.slug}
                  delay={(index % 3) * 0.08}
                  y={30}
                  className={`h-full ${pkg.highlight ? 'sm:col-span-2 lg:col-span-3' : ''}`}
                >
                  {pkg.highlight ? <FeaturedPackage pkg={pkg} /> : <PackageCard pkg={pkg} eager={index === 0} />}
                </FadeIn>
              ))}
            </div>
          </section>

          <section className="max-w-3xl mx-auto mb-24">
            <h2 className="text-center text-2xl md:text-4xl font-black uppercase text-[#042C53] mb-10 tracking-wide">
              Frequently Asked Questions
            </h2>
            <FaqList faqs={pricingFaqs} group="pricing-faq" />
          </section>

          <div className="flex justify-center pb-24">
            <Link
              to="/#contact"
              className="flex items-center gap-2 py-1 text-[#185FA5] hover:text-[#042C53] uppercase font-bold tracking-widest transition-colors group"
            >
              Still have questions? Contact Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}

export default PricingPage;
