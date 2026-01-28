
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import ExperienceEducation from './components/ExperienceEducation';
import Contact from './components/Contact';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <ExperienceEducation />
        <Contact />
      </main>
      
      <footer className="py-12 border-t border-white/10 bg-[#030712]">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-500 mb-4">
            &copy; {new Date().getFullYear()} Parimal Patel. Built with MERN Stack & AI.
          </p>
          <div className="flex justify-center gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">GitHub</a>
            <a href="https://tradebite.in" className="text-slate-400 hover:text-white transition-colors">TradeBite</a>
          </div>
        </div>
      </footer>

      {/* Interactive AI Assistant */}
      <AIChat />
    </div>
  );
};

export default App;
