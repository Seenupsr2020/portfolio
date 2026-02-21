
import React from 'react';
import { Calendar, Briefcase, CheckCircle2 } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "Website Developer",
      type: "Full time",
      company: "Tamizha Software Solutions",
      location: "Thiruthangal, Sivakasi",
      period: "02/2025 – Present",
      points: [
        "Developing and customizing WordPress-based websites, including themes and plugins.",
        "Designing user-friendly interfaces and optimizing site performance.",
        "Implementing client-specific features using HTML, CSS, JavaScript, PHP, and MySQL."
      ],
      color: "indigo"
    },
    {
      title: "Front End Developement internship",
      type: "Internship",
      company: "Software Internship",
      location: "Tuticorin",
      period: "01/2024 – 03/2024",
      points: [
        "Developed and maintained responsive webpages using HTML, CSS, and JAVASCRIPT.",
        "Collaborated with designers and back-end developers for UI implementation.",
        "Tested and debugged code for cross-browser compatibility and performance."
      ],
      color: "cyan"
    }
  ];

  return (
    <div className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Professional <span className="gradient-text">Experience</span></h2>
          <p className="text-slate-400">My journey through professional internships and full-time roles.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-slate-800"></div>

          <div className="space-y-16">
            {experiences.map((exp, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row gap-8 items-start ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                {/* Circle marker */}
                <div className={`absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full border-4 border-slate-950 z-10 ${
                  exp.color === 'indigo' ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]'
                }`}></div>
                
                <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'} ml-8 md:ml-0`}>
                  <div className={`flex items-center ${idx % 2 === 0 ? 'md:justify-end' : 'md:justify-start'} gap-2 text-sm font-bold mb-2 ${
                    exp.color === 'indigo' ? 'text-indigo-400' : 'text-cyan-400'
                  }`}>
                    <Calendar size={14} /> {exp.period}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">{exp.title}</h3>
                  <div className={`flex items-center ${idx % 2 === 0 ? 'md:justify-end' : 'md:justify-start'} gap-2 text-slate-300 font-medium mb-1`}>
                    <Briefcase size={14} /> {exp.company}
                  </div>
                  <div className={`text-slate-500 text-sm ${idx % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                    {exp.location} • <span className="text-indigo-500/80 italic">{exp.type}</span>
                  </div>
                </div>

                <div className={`md:w-1/2 ${idx % 2 === 0 ? 'pl-8 md:pl-12' : 'pr-0 md:pr-12 ml-8 md:ml-0'}`}>
                  <div className="p-6 bg-slate-900/40 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors">
                    <ul className="space-y-4">
                      {exp.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                          <CheckCircle2 size={16} className={`shrink-0 mt-0.5 ${exp.color === 'indigo' ? 'text-indigo-500' : 'text-cyan-500'}`} />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
