import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ImageSlider from './ImageSlider.jsx';
import { WIDE_FORMAT_CATEGORIES } from '@/data/projects.js';

function ProjectCard({ project, index, totalCards }) {
  const isWideFormat = WIDE_FORMAT_CATEGORIES.includes(project.category);

  // Cards shrink a little while they scroll up (.stack-card in index.css). Capped, so the effect stays subtle
  // no matter how many projects there are.
  const scrolledScale = 1 - Math.min(totalCards - 1 - index, 3) * 0.04;

  return (
    <div className="stack-card-box h-auto lg:min-h-[560px] lg:h-[85vh] flex items-center justify-center relative mb-6 sm:mb-8 md:mb-10 lg:mb-12" style={{ top: `${Math.min(index, 3) * 30}px` }}>
      <div
        style={{ '--scrolled-scale': scrolledScale, background: '#F5F9FF', border: '1px solid #B5D4F4' }}
        className="stack-card sticky top-24 md:top-32 w-full h-auto lg:h-full max-h-none lg:max-h-[700px] rounded-[24px] sm:rounded-[32px] md:rounded-[40px] overflow-hidden flex flex-col lg:flex-row"
      >
        <div className="flex flex-col w-full lg:w-1/2 lg:h-full z-10 relative p-4 sm:p-6 md:p-8 lg:p-10">
          <div
            className="text-[hsl(var(--primary))] font-black leading-none mb-3 sm:mb-4"
            style={{ fontSize: 'clamp(1.8rem, 5vw, 80px)' }}
          >
            {project.number}
          </div>

          <div className="flex flex-col gap-1 sm:gap-2 mb-3 sm:mb-4">
            <span className="text-[#185FA5] font-medium uppercase tracking-widest text-xs sm:text-sm">
              {project.category}
            </span>
            <h3 className="text-[#042C53] font-bold uppercase text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight">
              {project.name}
            </h3>
          </div>

          <p className="text-[#185FA5] font-light leading-relaxed text-sm sm:text-base mb-3 sm:mb-4 line-clamp-3 lg:line-clamp-4">
            {project.description}
          </p>

          <dl className="flex flex-wrap gap-2 sm:gap-5 mb-3">
            {[['Role', project.role], ['Client', project.client], ['Year', project.year]].map(([label, value]) => (
              <div key={label} className="flex flex-col">
                <dt className="text-xs text-[#185FA5] uppercase tracking-wider mb-1">{label}</dt>
                <dd className="text-sm text-[#042C53] font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <Link
            to={`/project/${project.id}`}
            className="self-start mt-4 lg:mt-auto px-6 py-2.5 rounded-full bg-[#2874C0] text-white font-bold uppercase tracking-wider hover:bg-[#042C53] transition-all duration-300 text-sm shadow-md hover:shadow-lg flex items-center gap-2 group"
          >
            <span>
              View Project<span className="sr-only">: {project.name}</span>
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <ImageSlider
          images={project.images}
          name={project.name}
          sizes={isWideFormat ? '(min-width: 1024px) 600px, 90vw' : '(min-width: 1024px) 600px, (min-width: 768px) 380px, 200px'}
          className={`w-full lg:w-1/2 bg-[#0A1F3D] ${isWideFormat ? 'aspect-video lg:aspect-auto lg:h-full' : 'h-[120px] sm:h-[180px] md:h-[240px] lg:h-full'}`}
        />
      </div>
    </div>
  );
}

export default ProjectCard;
