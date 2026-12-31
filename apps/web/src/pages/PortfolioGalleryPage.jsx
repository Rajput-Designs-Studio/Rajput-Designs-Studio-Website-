import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import FadeIn from '@/components/FadeIn.jsx';
import ImageSlider from '@/components/ImageSlider.jsx';
import Logo from '@/components/Logo.jsx';
import Seo from '@/components/Seo.jsx';
import { breadcrumbs } from '@/lib/structuredData.js';
import { projects, WIDE_FORMAT_CATEGORIES } from '@/data/projects.js';

// Filter buttons are generated from whatever categories exist in projects.js —
// add a project with a new category and it shows up here automatically.
const filters = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

function PortfolioGalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const shownProjects = projects.filter((project) => activeFilter === 'All' || project.category === activeFilter);

  return (
    <>
      <Seo
        path="/portfolio-gallery"
        title="Portfolio | Logo Design, Branding & UI/UX Projects — Rajput Designs Studio"
        description="View real client projects — food & restaurant branding, web UI design, game app UI/UX, logo design, social media graphics and more. See the quality before you buy."
        data={breadcrumbs(['Portfolio', '/portfolio-gallery'])}
      />

      <div className="min-h-screen bg-[#042C53] text-foreground pb-24">
        <header className="sticky top-0 z-50 glass-panel border-b border-[hsla(var(--primary)/0.1)]">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-white hover:text-[#85B7EB] transition-colors group">
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium uppercase tracking-wider text-sm">Back to Home</span>
            </Link>
            <Link to="/">
              <Logo onDark className="w-24 h-14 object-contain" />
            </Link>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 pt-16 sm:pt-24">
          <h1
            className="font-black uppercase tracking-tight leading-[1.1] text-balance mb-4 drop-shadow-md text-center"
            style={{ fontSize: 'clamp(1.8rem, 6vw, 5rem)', letterSpacing: '-0.02em' }}
          >
            <span style={{ color: '#ffffff' }}>Pro</span>
            <span style={{ color: '#378ADD' }}>jects</span>
          </h1>
          <p className="text-center text-white/80 max-w-2xl mx-auto mb-10 sm:mb-16 text-base sm:text-lg font-light">
            A curated collection of my best work across print, digital, and web design.
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-16" role="group" aria-label="Filter projects by category">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-[#85B7EB] text-[#042C53] glow-cyan-subtle'
                    : 'glass-panel text-white hover:text-[#85B7EB] hover:border-[hsl(var(--primary))]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {shownProjects.map((project, index) => {
              const isWideFormat = WIDE_FORMAT_CATEGORIES.includes(project.category);

              return (
                <FadeIn key={project.id} delay={(index % 3) * 0.1} y={30}>
                  <div className="glass-panel rounded-3xl overflow-hidden hover:border-[hsl(var(--primary))] transition-all duration-500 h-full flex flex-col">
                    <ImageSlider
                      images={project.images}
                      name={project.name}
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 90vw"
                      maxHeight={isWideFormat ? undefined : 256}
                      eager={index < 3}
                      autoplayButton
                      className={`bg-[#0A1F3D] ${isWideFormat ? 'aspect-video w-full' : 'h-48 sm:h-64'}`}
                    />

                    <div className="p-6 sm:p-8 flex flex-col flex-grow">
                      <p className="text-[#85B7EB] text-xs font-bold uppercase tracking-wider mb-3">{project.category}</p>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-[#85B7EB] font-black text-xl">{project.number}</span>
                        <h2 className="text-white font-bold text-xl uppercase tracking-wide">{project.name}</h2>
                      </div>
                      <p className="text-white/80 font-light text-sm leading-relaxed mb-6 flex-grow">{project.description}</p>
                      <Link
                        to={`/project/${project.id}`}
                        className="flex items-center gap-2 text-[#85B7EB] font-medium uppercase tracking-wider text-sm group/btn mt-auto py-1 hover:text-white transition-colors"
                      >
                        <span>
                          View Details<span className="sr-only">: {project.name}</span>
                        </span>
                        <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </main>
      </div>
    </>
  );
}

export default PortfolioGalleryPage;
