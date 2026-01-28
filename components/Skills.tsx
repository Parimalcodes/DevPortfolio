
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical <span className="text-indigo-500">Arsenal</span></h2>
          <div className="h-1.5 w-20 bg-indigo-500 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div key={cat} className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-xl font-bold mb-8 text-indigo-400 flex items-center gap-2">
                <i className={`fa-solid ${cat === 'Core Web' ? 'fa-code' : cat === 'MERN Stack' ? 'fa-layer-group' : 'fa-rocket'}`}></i>
                {cat}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {SKILLS.filter(s => s.category === cat).map((skill) => (
                  <div key={skill.name} className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors group">
                    <i className={`${skill.icon} text-2xl mb-2 text-slate-500 group-hover:text-white transition-colors`}></i>
                    <span className="text-xs font-semibold text-slate-400 text-center">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
