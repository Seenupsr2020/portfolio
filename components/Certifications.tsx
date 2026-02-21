
import React from 'react';
import { Award, ShieldCheck, ExternalLink } from 'lucide-react';
import { Certification } from '../types';

interface CertificationsProps {
  certifications: Certification[];
}

const Certifications: React.FC<CertificationsProps> = ({ certifications }) => {
  return (
    <div className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Achievements & <span className="gradient-text">Certifications</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Formal validations of my technical skills and professional training.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, idx) => (
            <div 
              key={`${cert.title}-${idx}`} 
              className="group bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-indigo-500/50 transition-all duration-500 flex flex-col shadow-xl"
            >
              {/* Certificate Image Container - Fixed Size to prevent layout shifts */}
              <div className="relative aspect-[4/3] bg-slate-800 overflow-hidden border-b border-slate-800">
                {cert.image ? (
                  <img 
                    src={cert.image} 
                    alt={cert.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-800/50">
                    <Award className="text-slate-700" size={64} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                
                {/* Badge Overlay */}
                <div className="absolute top-4 right-4">
                  <div className="p-2 bg-indigo-600/90 backdrop-blur-md rounded-xl shadow-lg shadow-indigo-600/20">
                    <Award className="text-white" size={20} />
                  </div>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-slate-400 font-medium text-sm">{cert.issuer}</p>
                  </div>
                </div>

                <div className="mt-auto pt-6 flex items-center justify-between border-t border-slate-800/50">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Date Issued</span>
                    <span className="text-sm font-semibold text-slate-300">{cert.date}</span>
                  </div>
                  
                  {cert.image ? (
                    <a 
                      href={cert.image} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-indigo-600 text-xs font-bold text-white rounded-lg transition-all uppercase tracking-widest border border-slate-700 hover:border-indigo-500"
                    >
                      View <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                      Verified <ShieldCheck size={14} />
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {certifications.length === 0 && (
          <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-dashed border-slate-800">
            <Award size={48} className="text-slate-700 mx-auto mb-4" />
            <p className="text-slate-500 italic">Certifications are coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Certifications;
