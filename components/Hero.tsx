
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-indigo-600/20 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-600/20 rounded-full blur-[120px] -z-10"></div>

      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-6 tracking-wider uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>Available for new opportunities</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
            I build digital <span className="gradient-text">experiences</span> with the MERN stack.
          </h1>

          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
            Hi, I'm <span className="text-white font-semibold">Parimal Patel</span>. A passionate MERN Developer from Valsad, India. I specialize in building robust, scalable web applications that solve real-world problems.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
            >
              View Projects <i className="fa-solid fa-arrow-right text-xs"></i>
            </a>
            <a
              href="https://tradebite.in"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-slate-800 text-white font-bold rounded-xl border border-white/10 hover:bg-slate-700 transition-all flex items-center justify-center gap-2"
            >
              Visit TradeBite <i className="fa-solid fa-external-link text-xs"></i>
            </a>
          </div>

          <div className="mt-16 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#030712] overflow-hidden bg-slate-800">
                  <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="avatar" />
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-500 italic">
              "Dedicated to clean code and seamless user experiences."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
