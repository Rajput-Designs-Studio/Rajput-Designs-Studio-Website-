import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimatedText from '@/components/AnimatedText.jsx';
import FadeIn from '@/components/FadeIn.jsx';
import Magnet from '@/components/Magnet.jsx';
import ProjectCard from '@/components/ProjectCard.jsx';
import Seo from '@/components/Seo.jsx';
import ServiceCard from '@/components/ServiceCard.jsx';
import ContactSection from '@/components/home/ContactSection.jsx';
import Expertise from '@/components/home/Expertise.jsx';
import HomeHeader from '@/components/home/HomeHeader.jsx';
import PictureStrip from '@/components/home/PictureStrip.jsx';
import ReviewCarousel, { Avatar, Stars } from '@/components/home/ReviewCarousel.jsx';
import { homeFaqs } from '@/data/faqs.js';
import { priceOf } from '@/data/packages.js';
import { services } from '@/data/profile.js';
import { projects } from '@/data/projects.js';
import { reviews } from '@/data/reviews.js';
import { homeData } from '@/lib/structuredData.js';

const title = `Rajput Designs Studio — Freelance Graphic Designer Pakistan | Logo ${priceOf('logo-design')} · Branding ${priceOf('full-branding')}`;
const description = `Professional freelance graphic designer in Pakistan — logo design ${priceOf('logo-design')}, menu design ${priceOf('menu-design')}, full branding ${priceOf('full-branding')}. Fast delivery, 100% satisfaction. Trusted by clients worldwide.`;

const heroButton = 'px-7 py-3.5 rounded-full border-2 font-bold uppercase tracking-wider transition-colors duration-300';

const decoration = (src, side, x, delay) => (
  <FadeIn delay={delay} x={x} y={0} duration={0.9} className={`hidden md:block absolute top-[5%] ${side}`}>
    <div className="glass-panel p-4 rounded-2xl">
      <img src={src} alt="" width="160" height="160" loading="lazy" className="w-[160px] h-auto" />
    </div>
  </FadeIn>
);

function HomePage() {
  const { hash, key } = useLocation();

  // Links such as /#contact scroll to that part of the page
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <>
      <Seo title={title} description={description} path="/" data={homeData({ title, description })} />

      <div className="overflow-x-clip bg-background">
        <HomeHeader />

        <main>
          {/* ── HERO ── */}
          <section id="hero" className="min-h-[78svh] md:min-h-screen py-16 flex flex-col items-center justify-center overflow-x-clip px-4" style={{ background: 'linear-gradient(135deg, #031e3d 0%, #042C53 40%, #0C3A6B 70%, #042C53 100%)' }}>
            <div className="max-w-6xl mx-auto text-center">
              <Magnet padding={200} strength={1} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
                <h1
                  className="font-black uppercase tracking-tight leading-[1.1] text-balance mb-4 drop-shadow-md"
                  style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)', letterSpacing: '-0.02em' }}
                >
                  <span style={{ color: '#ffffff' }}>Graphic Design That Makes </span>
                  <span style={{ color: '#378ADD' }}>People Stop Scrolling</span>
                </h1>
                <p
                  className="text-white font-light tracking-wide text-balance opacity-90"
                  style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)' }}
                >
                  Professional graphic designer — logo design, brand identity, social media graphics &amp; UI/UX for clients worldwide.
                </p>
              </Magnet>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link to="/portfolio-gallery" className={`${heroButton} bg-white text-[#042C53] border-white hover:bg-[#85B7EB] hover:border-[#85B7EB]`}>
                  See my work
                </Link>
                <Link to="/pricing" className={`${heroButton} text-white border-white/80 hover:bg-white hover:text-[#042C53]`}>
                  View prices
                </Link>
              </div>
            </div>
          </section>

          <PictureStrip />

          {/* ── ABOUT ── */}
          <section id="about" className="min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-16 sm:py-24 relative bg-[#E6F1FB] border-t border-[#B5D4F4]">
            {decoration('/images/moon.webp', 'left-4 lg:left-12 xl:left-24', -80, 0.1)}
            {decoration('/images/lego.webp', 'right-4 lg:right-12 xl:right-24', 80, 0.3)}
            <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16 relative z-10 w-full max-w-5xl mx-auto">
              <FadeIn y={40}>
                <h2 className="font-black uppercase leading-none tracking-tight text-center mb-4" style={{ fontSize: 'clamp(2rem, 8vw, 120px)', letterSpacing: '-0.02em' }}>
                  <span style={{ color: '#042C53' }}>About </span>
                  <span style={{ color: '#378ADD' }}>Me</span>
                </h2>
              </FadeIn>
              <AnimatedText
                text="My name is Muhammad Ismail — a freelance graphic designer based in Pakistan. With 1+ year of professional experience in logo design, brand identity, social media graphics, and digital visuals, I use Photoshop, Illustrator, Figma, and InDesign to turn ideas into clean, professional designs that connect with the right people."
                className="text-[#0D1F3C] font-medium text-center leading-relaxed"
                style={{ fontSize: 'clamp(1rem, 2.5vw, 1.5rem)' }}
              />
            </div>
          </section>

          {/* ── SERVICES ── */}
          <section id="services" className="services-section px-5 sm:px-8 md:px-10 py-24 sm:py-32 relative z-10 border-t border-[#0C3A6B]" style={{ background: 'linear-gradient(160deg, #042C53 0%, #0a3560 50%, #042C53 100%)' }}>
            <h2 className="font-black uppercase text-center mb-16 sm:mb-24" style={{ fontSize: 'clamp(2rem, 8vw, 120px)', letterSpacing: '-0.02em' }}>
              <span style={{ color: '#ffffff' }}>Ser</span>
              <span style={{ color: '#378ADD' }}>vices</span>
            </h2>
            <div className="max-w-5xl mx-auto mb-16">
              {services.map((service, index) => (
                <ServiceCard key={service.number} service={service} index={index} />
              ))}
            </div>
            <FadeIn delay={0.2} y={20} className="flex justify-center max-w-5xl mx-auto">
              <div className="p-6 sm:p-10 rounded-3xl w-full flex flex-col md:flex-row items-center justify-between gap-6" style={{ background: 'linear-gradient(135deg, #2874C0 0%, #185FA5 100%)', boxShadow: '0 16px 48px rgba(55,138,221,0.4)' }}>
                <div className="text-center md:text-left">
                  <h3 className="text-white text-xl sm:text-2xl font-bold uppercase tracking-wider mb-2">Ready to start?</h3>
                  <p className="text-white font-light text-base sm:text-lg">Check out our transparent pricing plans tailored for your needs.</p>
                </div>
                <Link
                  to="/pricing"
                  className="px-8 py-4 rounded-full font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex items-center gap-2 group bg-white text-[#042C53] hover:bg-[#042C53] hover:text-white"
                >
                  View Pricing
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </FadeIn>
          </section>

          {/* ── PROJECTS ── */}
          <section id="projects" className="bg-[#F5F9FF] px-4 sm:px-6 md:px-8 lg:px-10 py-16 sm:py-20 md:py-24 lg:py-32 relative z-20 border-t border-[#B5D4F4]">
            <FadeIn y={30} className="mb-12 sm:mb-16 md:mb-20 lg:mb-24">
              <h2 className="font-black uppercase text-center" style={{ fontSize: 'clamp(1.8rem, 6vw, 120px)', letterSpacing: '-0.02em' }}>
                <span style={{ color: '#042C53' }}>Pro</span>
                <span style={{ color: '#378ADD' }}>jects</span>
              </h2>
            </FadeIn>
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col gap-8 sm:gap-12 md:gap-16">
                {projects.map((project, index) => (
                  <ProjectCard key={project.number} project={project} index={index} totalCards={projects.length} />
                ))}
              </div>
              <FadeIn y={30} className="flex justify-center mt-16 sm:mt-20 md:mt-24 lg:mt-32">
                <Link
                  to="/portfolio-gallery"
                  className="px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-[#2874C0] text-white font-bold uppercase tracking-wider text-sm sm:text-base hover:bg-[#042C53] transition-all duration-300 flex items-center gap-2 sm:gap-3 group"
                >
                  View All Projects
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </FadeIn>
            </div>
          </section>

          {/* ── REVIEWS ── */}
          <section className="bg-[#E6F1FB] px-5 sm:px-8 md:px-10 py-24 relative z-20 border-t border-[#B5D4F4]">
            <div className="max-w-7xl mx-auto">
              <FadeIn y={30} className="mb-8 text-center">
                <h2 className="font-black uppercase leading-none tracking-tight mb-6" style={{ fontSize: 'clamp(2rem, 8vw, 60px)', letterSpacing: '-0.02em' }}>
                  <span style={{ color: '#042C53' }}>What clients </span>
                  <span style={{ color: '#378ADD' }}>say</span>
                </h2>
                <p className="text-[#185FA5] font-light leading-relaxed max-w-3xl mx-auto" style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>
                  Real feedback from real clients. These testimonials represent the impact of our work on their success.
                  We&apos;re proud to have helped transform their brands and businesses through strategic design and creative solutions.
                </p>
              </FadeIn>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {reviews.filter((review) => review.excerpt).map((review) => (
                  <div key={review.author} className="bg-white border border-[#E8EEF5] rounded-2xl p-6 flex flex-col gap-4">
                    <Stars rating={review.rating} size={14} />
                    <p className="text-[#4B5563] text-sm leading-relaxed flex-1">&ldquo;{review.excerpt}&rdquo;</p>
                    <div className="flex items-center gap-3 pt-2 border-t border-[#E8EEF5]">
                      <Avatar review={review} className="w-9 h-9 text-[13px]" />
                      <div>
                        <p className="text-[#042C53] font-bold text-sm">{review.author}</p>
                        <p className="text-[#185FA5] text-xs">{review.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <ReviewCarousel />
            </div>
          </section>

          {/* ── QUESTIONS ── */}
          <section id="faq" className="bg-white px-5 sm:px-8 md:px-10 py-24 border-t border-[#B5D4F4] relative z-20">
            <div className="max-w-4xl mx-auto">
              <FadeIn y={30} className="mb-12 text-center">
                <h2 className="font-black uppercase tracking-tight mb-4" style={{ fontSize: 'clamp(1.8rem, 5vw, 60px)', letterSpacing: '-0.02em' }}>
                  <span style={{ color: '#042C53' }}>Frequently Asked </span>
                  <span style={{ color: '#378ADD' }}>Questions</span>
                </h2>
                <p className="text-[#185FA5] font-light max-w-xl mx-auto">Everything you need to know before hiring a graphic designer.</p>
              </FadeIn>
              {homeFaqs.map(({ question, answer }) => (
                <FadeIn key={question} y={15}>
                  <div className="py-6 border-b border-[#B5D4F4]">
                    <h3 className="text-[#042C53] font-bold text-base sm:text-lg mb-2">{question}</h3>
                    <p className="text-[#185FA5] font-light leading-relaxed text-sm sm:text-base">{answer}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </section>

          <Expertise />
          <ContactSection />
        </main>
      </div>
    </>
  );
}

export default HomePage;
