
import React from 'react';
import { ArrowRight, Download, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-600/20 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-block px-4 py-1.5 mb-6 border border-indigo-500/30 rounded-full bg-indigo-500/5 backdrop-blur-sm">
          <span className="text-sm font-medium text-indigo-300">Ready for New Opportunities</span>
        </div>
        
        <h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-6">
          I'm <span className="gradient-text">{PERSONAL_INFO.name}</span>
        </h1>
        <h2 className="text-2xl md:text-4xl font-semibold text-slate-300 mb-6">
          Professional <span className="text-indigo-400">{PERSONAL_INFO.role}</span>
        </h2>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Enthusiastic and detail-oriented B.E. CSE graduate with hands-on experience in WordPress development and modern web technologies.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2 group shadow-lg shadow-indigo-600/20"
          >
            Hire Me
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href={`https://${PERSONAL_INFO.canva}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 border border-slate-700 hover:border-slate-500 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2 bg-slate-900/50 backdrop-blur-sm"
          >
            <ExternalLink size={20} />
            View My Work
          </a>
        </div>

        <div className="flex items-center justify-center gap-6">
          <a href={`https://${PERSONAL_INFO.github}`} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-indigo-400 transition-colors"><Github size={24} /></a>
          <a href={`https://www.linkedin.com/in/g-seenivasa-perumal-783147266`} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-indigo-400 transition-colors"><Linkedin size={24} /></a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
