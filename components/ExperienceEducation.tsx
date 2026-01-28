
import React from 'react';
import { EXPERIENCES, EDUCATIONS } from '../constants';

const ExperienceEducation: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-[#070b14]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Experience */}
          <div>
            <div className="mb-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Professional <span className="text-indigo-500">Journey</span></h2>
              <div className="h-1.5 w-20 bg-indigo-500 rounded-full"></div>
            </div>

            <div className="space-y-12">
              {EXPERIENCES.map((exp, i) => (
                <div key={i} className="relative pl-8 border-l-2 border-indigo-500/30">
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>
                  <span className="text-indigo-400 font-bold text-sm mb-2 block">{exp.duration}</span>
                  <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                  <p className="text-lg text-slate-300 font-medium mb-4">{exp.company} • {exp.location}</p>
                  <ul className="space-y-3">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="text-slate-400 flex items-start gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500/50 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="mb-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Academic <span className="text-purple-500">Roots</span></h2>
              <div className="h-1.5 w-20 bg-purple-500 rounded-full"></div>
            </div>

            <div className="space-y-8">
              {EDUCATIONS.map((edu, i) => (
                <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors">
                  <h3 className="text-xl font-bold mb-1">{edu.degree}</h3>
                  <p className="text-purple-400 font-semibold mb-3">{edu.institution}</p>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <i className="fa-solid fa-location-dot"></i> {edu.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceEducation;
