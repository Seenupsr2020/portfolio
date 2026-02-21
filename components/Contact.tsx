
import React from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Github, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's <span className="gradient-text">Work Together</span></h2>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed">
              Open to new projects and full-time opportunities. Reach out if you're looking for a dedicated Website Developer.
            </p>

            <div className="space-y-6 mb-12">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center group-hover:border-indigo-500 transition-colors">
                  <Mail className="text-indigo-400" size={20} />
                </div>
                <div>
                  <div className="text-sm text-slate-500">Email Me</div>
                  <div className="text-white font-medium">{PERSONAL_INFO.email}</div>
                </div>
              </a>
              
              <a href={`tel:${PERSONAL_INFO.phone}`} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center group-hover:border-indigo-500 transition-colors">
                  <Phone className="text-cyan-400" size={20} />
                </div>
                <div>
                  <div className="text-sm text-slate-500">Call Me</div>
                  <div className="text-white font-medium">{PERSONAL_INFO.phone}</div>
                </div>
              </a>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center group-hover:border-indigo-500 transition-colors">
                  <MapPin className="text-indigo-400" size={20} />
                </div>
                <div>
                  <div className="text-sm text-slate-500">Location</div>
                  <div className="text-white font-medium">{PERSONAL_INFO.location}</div>
                </div>
              </div>
              
              <a href={`https://${PERSONAL_INFO.canva}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center group-hover:border-indigo-500 transition-colors">
                  <Globe className="text-cyan-400" size={20} />
                </div>
                <div>
                  <div className="text-sm text-slate-500">Portfolio Site</div>
                  <div className="text-white font-medium">Seenivasaperumal Portfolio</div>
                </div>
              </a>
            </div>

            <div className="flex gap-4">
              <a href={`https://www.linkedin.com/in/g-seenivasa-perumal-783147266`} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white hover:border-indigo-500 transition-all">
                <Linkedin size={20} />
              </a>
              <a href={`https://${PERSONAL_INFO.github}`} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white hover:border-indigo-500 transition-all">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl relative">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-indigo-500/10 blur-2xl rounded-full"></div>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    placeholder="Seenivasaperumal G"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    placeholder="seenu@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/20 group"
              >
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
