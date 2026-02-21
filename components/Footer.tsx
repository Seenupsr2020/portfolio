
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold gradient-text">Portfolio.</div>
          
          <div className="text-slate-500 text-sm text-center">
            © {currentYear} Seenivasaperumal G. All rights reserved.
          </div>
          
          <div className="flex gap-8">
            <a href="#home" className="text-slate-400 hover:text-white transition-colors text-sm">Home</a>
            <a href="#projects" className="text-slate-400 hover:text-white transition-colors text-sm">Projects</a>
            <a href="#contact" className="text-slate-400 hover:text-white transition-colors text-sm">Contact</a>
          </div>
        </div>
        
        <div className="mt-8 text-center text-slate-600 text-[10px] uppercase tracking-widest">
         
        </div>
      </div>
    </footer>
  );
};

export default Footer;
