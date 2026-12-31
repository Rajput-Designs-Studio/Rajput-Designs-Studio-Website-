import React from 'react';
import { Award, Briefcase, Languages, PenTool } from 'lucide-react';
import FadeIn from '@/components/FadeIn.jsx';
import { certifications, experience, languages, skills } from '@/data/profile.js';

const Part = ({ icon: Icon, title, children }) => (
  <div>
    <div className="flex items-center gap-4 mb-8">
      <Icon className="w-8 h-8 text-[hsl(var(--primary))]" />
      <h3 className="text-white text-2xl sm:text-3xl font-bold uppercase">{title}</h3>
    </div>
    {children}
  </div>
);

const Expertise = () => (
  <section id="resume" className="px-5 sm:px-8 md:px-10 py-24 relative z-20 border-t border-[#0C3A6B]" style={{ background: 'linear-gradient(135deg, #042C53 0%, #0C3A6B 50%, #042C53 100%)' }}>
    <div className="max-w-7xl mx-auto">
      <FadeIn y={30}>
        <h2 className="font-black uppercase text-center mb-12 md:mb-24" style={{ fontSize: 'clamp(1.8rem, 6vw, 80px)', letterSpacing: '-0.02em' }}>
          <span style={{ color: '#ffffff' }}>My </span>
          <span style={{ color: '#378ADD' }}>Expertise</span>
        </h2>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        <div className="flex flex-col gap-16">
          <Part icon={Briefcase} title="Experience">
            <div className="relative border-l-2 border-[hsla(var(--primary)/0.3)] ml-3 md:ml-4">
              {experience.map((job, index) => (
                <FadeIn key={job.period} delay={index * 0.1} y={20}>
                  <div className="mb-10 ml-8 relative group">
                    <div className="absolute w-4 h-4 bg-[hsl(var(--primary))] rounded-full -left-[41px] top-1 glow-cyan-subtle group-hover:scale-125 transition-transform" />
                    <p className="text-[#85B7EB] text-sm uppercase tracking-wider font-semibold">{job.period}</p>
                    <h4 className="text-white text-lg sm:text-xl font-bold mt-1 uppercase">{job.role}</h4>
                    <p className="text-[#85B7EB] text-sm font-medium mb-3">{job.company}</p>
                    <p className="text-[#85B7EB] font-light text-sm leading-relaxed max-w-md">{job.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </Part>

          <Part icon={Award} title="Certifications">
            <div className="flex flex-col gap-6">
              {certifications.map((cert, index) => (
                <FadeIn key={cert.name} delay={index * 0.1} y={20}>
                  <div className="glass-panel p-5 sm:p-6 rounded-2xl relative overflow-hidden hover:bg-[hsla(var(--primary)/0.08)] transition-all duration-300">
                    <div className="absolute top-0 left-0 w-1 h-full bg-[hsl(var(--primary))] glow-cyan-subtle" />
                    <h4 className="text-white text-base sm:text-lg font-bold uppercase leading-tight mb-2">{cert.name}</h4>
                    <p className="text-[#85B7EB] font-medium text-sm mb-1">{cert.issuer}</p>
                    <p className="text-[#85B7EB] text-xs">{cert.date}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </Part>
        </div>

        <div className="flex flex-col gap-16">
          <Part icon={PenTool} title="Skills">
            <div className="flex flex-col gap-6">
              {skills.map((skill, index) => (
                <FadeIn key={skill.name} delay={index * 0.05} y={15}>
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="text-white uppercase tracking-wide">{skill.name}</span>
                    <span className="text-[#85B7EB] font-bold">{skill.value}%</span>
                  </div>
                  <div className="w-full bg-[hsla(var(--primary)/0.1)] border border-[hsla(var(--primary)/0.2)] rounded-full h-2.5 overflow-hidden">
                    <div className="bg-[hsl(var(--primary))] h-full rounded-full glow-cyan-subtle" style={{ width: `${skill.value}%` }} />
                  </div>
                </FadeIn>
              ))}
            </div>
          </Part>

          <Part icon={Languages} title="Languages">
            <div className="flex flex-col gap-8">
              {languages.map((lang, index) => (
                <FadeIn key={lang.name} delay={index * 0.1} y={15}>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-white uppercase tracking-wide font-medium">{lang.name}</span>
                    <span className="text-[#85B7EB] text-sm font-bold">{lang.score}/10</span>
                  </div>
                  <div className="flex gap-1.5 sm:gap-2 flex-wrap">
                    {Array.from({ length: 10 }, (_, i) => (
                      <span
                        key={i}
                        className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full ${
                          i < lang.score
                            ? 'bg-[hsl(var(--primary))] glow-cyan-subtle'
                            : 'bg-[hsla(var(--primary)/0.15)] border border-[hsla(var(--primary)/0.3)] scale-90'
                        }`}
                      />
                    ))}
                  </div>
                </FadeIn>
              ))}
            </div>
          </Part>
        </div>
      </div>
    </div>
  </section>
);

export default Expertise;
