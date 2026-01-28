
import React from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-[#070b14]">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-indigo-500">Projects</span></h2>
          <div className="h-1.5 w-20 bg-indigo-500 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="group relative">
              <div className="relative overflow-hidden rounded-3xl bg-slate-800 aspect-video mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                {project.link && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-white text-black font-bold rounded-xl flex items-center gap-2"
                    >
                      Visit Website <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                  </div>
                )}
              </div>
              
              <div>
                <div className="flex items-center gap-3 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-bold tracking-widest uppercase px-2 py-1 bg-white/5 border border-white/10 rounded-md text-slate-400">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
