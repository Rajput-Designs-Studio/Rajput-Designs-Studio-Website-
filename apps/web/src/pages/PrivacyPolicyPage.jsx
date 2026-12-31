import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Logo from '@/components/Logo.jsx';
import Seo from '@/components/Seo.jsx';
import { EMAIL, PHONE } from '@/data/site.js';
import { breadcrumbs } from '@/lib/structuredData.js';

const linkStyle = 'font-medium text-[#185FA5] underline underline-offset-4 hover:text-[#042C53]';

const OutsideLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkStyle}>{children}</a>
);
const EmailLink = () => <a href={`mailto:${EMAIL}`} className={linkStyle}>{EMAIL}</a>;

const Part = ({ title, children }) => (
  <section className="mb-10">
    <h2 className="text-xl sm:text-2xl font-bold mb-3">{title}</h2>
    <div className="space-y-3 text-[#33475B] leading-relaxed">{children}</div>
  </section>
);

function PrivacyPolicyPage() {
  return (
    <>
      <Seo
        path="/privacy-policy"
        title="Privacy Policy | Rajput Designs Studio"
        description="What happens with the details you send Rajput Designs Studio, what Google Analytics and Microsoft Clarity record on this website, and how to have your data deleted."
        data={breadcrumbs(['Privacy Policy', '/privacy-policy'])}
      />

      <div className="min-h-screen bg-[#E6F1FB] text-[#042C53] pb-24">
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#B5D4F4]">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-[#042C53] hover:text-[#185FA5] transition-colors group">
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium uppercase tracking-wider text-sm">Back to Home</span>
            </Link>
            <Logo className="h-[45px] w-auto" />
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-5 sm:px-8 pt-16 sm:pt-20">
          <h1 className="font-black uppercase tracking-tight leading-[1.1] mb-4" style={{ fontSize: 'clamp(1.8rem, 6vw, 4rem)' }}>
            Privacy <span className="text-[#378ADD]">Policy</span>
          </h1>
          <p className="text-[#33475B] mb-12">Last updated: January 2027</p>

          <Part title="Who we are">
            <p>
              Rajput Designs Studio is the graphic design studio of Muhammad Ismail in Jhelum and Islamabad, Pakistan.
              For any question about your data, write to <EmailLink />.
            </p>
          </Part>

          <Part title="What you send us">
            <p>
              The contact form asks for your name, your email address and your message. The order form asks for your
              name, your email address, your business name and the details of your project. Your WhatsApp number is
              optional.
            </p>
            <p>
              We use these details to answer you and to do the work you order. Both forms are sent through{' '}
              <OutsideLink href="https://www.emailjs.com/legal/privacy-policy/">EmailJS</OutsideLink> and arrive in our
              Gmail inbox. If you write to us on WhatsApp or on social media, the privacy policy of that service applies
              as well.
            </p>
          </Part>

          <Part title="How visits are measured">
            <p>
              <OutsideLink href="https://policies.google.com/privacy">Google Analytics</OutsideLink> counts visits. It
              shows us which pages are read, which country or city visitors come from and what kind of device they use.
            </p>
            <p>
              <OutsideLink href="https://www.microsoft.com/privacy/privacystatement">Microsoft Clarity</OutsideLink>{' '}
              records how visitors use the pages: clicks, scrolling and mouse movements. We can look at them as heatmaps
              and as a replay of a visit.
            </p>
            <p>Both save cookies in your browser. We use what they show us to improve this website.</p>
          </Part>

          <Part title="Payments">
            <p>
              You pay on Upwork or Payoneer. You enter your card or bank details there, not on this website, and the
              privacy policy of that service applies.
            </p>
          </Part>

          <Part title="Where this website runs">
            <p>
              This website is hosted by <OutsideLink href="https://vercel.com/legal/privacy-notice">Vercel</OutsideLink>.
              To deliver the pages, Vercel processes technical data such as your IP address. Vercel and the other
              services named here may process data outside your country.
            </p>
          </Part>

          <Part title="How long we keep your details">
            <p>We keep your messages and orders for as long as we need them for your project and for questions about it afterwards.</p>
          </Part>

          <Part title="Your choices">
            <p>
              You can ask us which details we have about you, and have them corrected or deleted. Write to <EmailLink />{' '}
              or send a WhatsApp message to {PHONE}.
            </p>
            <p>
              You can delete or block cookies in the settings of your browser. Google also offers a{' '}
              <OutsideLink href="https://tools.google.com/dlpage/gaoptout">browser add-on</OutsideLink> that turns Google
              Analytics off on every website.
            </p>
          </Part>

          <Part title="Changes">
            <p>If something changes, you will find the new version on this page.</p>
          </Part>
        </main>
      </div>
    </>
  );
}

export default PrivacyPolicyPage;
