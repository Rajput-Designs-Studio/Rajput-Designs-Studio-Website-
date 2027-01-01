import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ZoomIn } from 'lucide-react';
import FadeIn from '@/components/FadeIn.jsx';
import ImageSlider from '@/components/ImageSlider.jsx';
import Lightbox from '@/components/Lightbox.jsx';
import Logo from '@/components/Logo.jsx';
import Seo from '@/components/Seo.jsx';
import SiteImage from '@/components/SiteImage.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';
import { breadcrumbs } from '@/lib/structuredData.js';
import { projects } from '@/data/projects.js';
import { SITE_NAME, SITE_URL, fullUrl } from '@/data/site.js';

// First part of a text for search results, cut between two words
const shorten = (text, max = 155) => (text.length <= max ? text : `${text.slice(0, text.lastIndexOf(' ', max))}…`);

function ProjectDetailPage() {
  const { id } = useParams();
  const [enlarged, setEnlarged] = useState(null);

  const currentIndex = projects.findIndex((p) => String(p.id) === id);
  if (currentIndex < 0) return <NotFoundPage />;

  const project = projects[currentIndex];
  const prevProject = projects[currentIndex - 1];
  const nextProject = projects[currentIndex + 1];
  const offer = project.offer || { to: '/pricing', label: 'View Pricing' };
  const path = `/project/${project.id}`;

  return (
    <>
      <Seo
        path={path}
        title={`${project.name} | Graphic Design Portfolio — Rajput Designs Studio`}
        description={shorten(project.description)}
        image={project.share}
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: project.name,
            description: project.description,
            creator: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
            url: fullUrl(path),
            image: project.images.length > 0 ? project.images.map(fullUrl) : undefined,
            genre: project.category,
          },
          breadcrumbs(['Portfolio', '/portfolio-gallery'], [project.name, path]),
        ]}
      />

      <div className="min-h-screen bg-[#042C53] text-white pb-24">
        <header className="sticky top-0 z-50 glass-panel border-b border-[hsla(var(--primary)/0.1)]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
            <Link
              to="/portfolio-gallery"
              className="flex items-center gap-2 text-white hover:text-[#85B7EB] transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium uppercase tracking-wider text-sm">Back to Portfolio</span>
            </Link>
            <Link to="/">
              <Logo onDark className="w-24 h-14 object-contain" />
            </Link>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 pt-10 sm:pt-16">
          <ImageSlider
            key={project.id}
            images={project.images}
            name={project.name}
            sizes="(min-width: 1280px) 1100px, 90vw"
            eager
            className="rounded-3xl h-[45vw] min-h-[240px] max-h-[620px] mb-12 sm:mb-16 bg-[#0A1F3D]"
          />

          <FadeIn y={30}>
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 mb-16 sm:mb-20">
              <div className="lg:w-7/12">
                <div className="flex items-center gap-4 mb-4 flex-wrap">
                  <span
                    className="text-[hsl(var(--primary))] font-black"
                    style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1 }}
                  >
                    {project.number}
                  </span>
                  <span className="glass-panel px-4 py-1.5 rounded-full text-[#85B7EB] text-xs font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <h1
                  className="font-black uppercase leading-tight mb-6 text-white"
                  style={{ fontSize: 'clamp(1.6rem, 4vw, 3.5rem)', letterSpacing: '-0.02em' }}
                >
                  {project.name}
                </h1>
                <p className="text-white/75 font-light leading-relaxed text-base sm:text-lg">
                  {project.description}
                </p>
              </div>

              <dl className="lg:w-5/12 flex flex-col gap-4">
                {[
                  { label: 'Role', value: project.role },
                  { label: 'Client', value: project.client },
                  { label: 'Year', value: project.year },
                  { label: 'Category', value: project.category },
                ].map(({ label, value }) => (
                  <div key={label} className="glass-panel rounded-2xl p-5 flex items-center justify-between border border-[hsla(var(--primary)/0.15)]">
                    <dt className="text-xs text-[#85B7EB] uppercase tracking-widest font-semibold">{label}</dt>
                    <dd className="text-white font-medium text-sm text-right max-w-[60%]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </FadeIn>

          {project.images.length > 1 && (
            <section className="mb-16 sm:mb-20">
              <h2 className="text-white font-black uppercase text-xl sm:text-2xl tracking-wider mb-6 sm:mb-8">
                <span style={{ color: '#378ADD' }}>All </span>
                <span>Images</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {project.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setEnlarged(i)}
                    aria-label={`Enlarge picture ${i + 1} of ${project.images.length}`}
                    className="relative rounded-2xl overflow-hidden h-52 sm:h-64 cursor-zoom-in group/tile bg-[#0A1F3D]"
                  >
                    <SiteImage
                      src={src}
                      alt={`${project.name}, picture ${i + 1}`}
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 90vw"
                      maxHeight={256}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover/tile:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute inset-0 group-hover/tile:bg-black/30 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover/tile:opacity-100 transition-opacity bg-white/90 rounded-full p-2.5">
                        <ZoomIn className="w-5 h-5 text-[#042C53]" />
                      </span>
                    </span>
                    <span className="absolute bottom-3 right-3 bg-[#031e3d]/80 text-white text-xs font-bold px-2 py-1 rounded-full tracking-widest">
                      {i + 1}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          <FadeIn y={20}>
            <div className="bg-[#0C3A6B] border border-[hsla(var(--primary)/0.4)] p-6 sm:p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
              <div className="text-center md:text-left">
                <h2 className="text-white text-xl sm:text-2xl font-bold uppercase tracking-wider mb-2">Love this work?</h2>
                <p className="text-[#85B7EB] font-light text-base sm:text-lg">Get a similar design for your brand. Clear, upfront pricing — no surprises.</p>
              </div>
              <Link
                to={offer.to}
                className="px-8 py-4 rounded-full border-2 border-[hsl(var(--primary))] text-white font-bold uppercase tracking-wider hover:bg-[#2874C0] transition-all duration-300 whitespace-nowrap flex items-center gap-2 group"
              >
                {offer.label}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeIn>

          <FadeIn y={20}>
            <nav aria-label="More projects" className="border-t border-[hsla(var(--primary)/0.2)] pt-10 flex flex-col sm:flex-row items-stretch gap-4 mb-12">
              {prevProject ? (
                <Link
                  to={`/project/${prevProject.id}`}
                  className="flex-1 glass-panel rounded-2xl p-5 sm:p-6 flex items-center gap-4 hover:border-[hsl(var(--primary))] transition-all group"
                >
                  <ArrowLeft className="w-5 h-5 text-[#85B7EB] group-hover:-translate-x-1 transition-transform shrink-0" />
                  <span>
                    <span className="block text-xs text-[#85B7EB] uppercase tracking-widest font-semibold mb-1">Previous</span>
                    <span className="block text-white font-bold uppercase text-sm leading-tight">{prevProject.name}</span>
                  </span>
                </Link>
              ) : <div className="flex-1" />}

              {nextProject ? (
                <Link
                  to={`/project/${nextProject.id}`}
                  className="flex-1 glass-panel rounded-2xl p-5 sm:p-6 flex items-center justify-end gap-4 hover:border-[hsl(var(--primary))] transition-all group text-right"
                >
                  <span>
                    <span className="block text-xs text-[#85B7EB] uppercase tracking-widest font-semibold mb-1">Next</span>
                    <span className="block text-white font-bold uppercase text-sm leading-tight">{nextProject.name}</span>
                  </span>
                  <ArrowRight className="w-5 h-5 text-[#85B7EB] group-hover:translate-x-1 transition-transform shrink-0" />
                </Link>
              ) : <div className="flex-1" />}
            </nav>
          </FadeIn>

          <FadeIn y={20}>
            <div className="flex justify-center pb-8">
              <Link
                to="/portfolio-gallery"
                className="flex items-center gap-2 px-8 py-4 rounded-full bg-[#2874C0] text-white font-bold uppercase tracking-wider hover:bg-[#185FA5] transition-all duration-300 group"
              >
                View All Projects
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeIn>
        </main>
      </div>

      {enlarged !== null && (
        <Lightbox images={project.images} index={enlarged} name={project.name} onChange={setEnlarged} onClose={() => setEnlarged(null)} />
      )}
    </>
  );
}

export default ProjectDetailPage;
