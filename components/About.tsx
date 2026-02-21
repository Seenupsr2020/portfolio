
import React from 'react';
import { User, Code, Rocket, BookOpen } from 'lucide-react';
import { EDUCATION } from '../constants';

const About: React.FC = () => {
  const stats = [
    { label: 'Year Experience', value: '1+', icon: <Rocket className="text-indigo-400" /> },
    { label: 'Degree', value: 'B.E CSE', icon: <BookOpen className="text-cyan-400" /> },
    { label: 'Languages', value: 'Tamil, Eng', icon: <User className="text-indigo-400" /> },
    { label: 'Live Projects', value: '9+', icon: <Code className="text-cyan-400" /> },
  ];

  return (
    <div className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl opacity-20 blur-xl group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative rounded-2xl overflow-hidden aspect-square border border-slate-800">
              {/* <img 
                src="/seenuimg.jpeg" 
                alt="Profile" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-500 group-hover:scale-105"
              /> */}
              <img src="/img/seenuimg.jpeg" alt="profile" className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-500 group-hover:scale-105" />
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Building the Web with <span className="gradient-text">Precision</span>
            </h2>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              I am Seenivasaperumal G, a dedicated Website Developer currently working at Tamizha Software Solutions. 
              I specialize in building and customizing responsive WordPress websites, integrating plugins, and optimizing site performance. 
              With a background in B.E. Computer Science, I bring strong problem-solving skills to every project.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/30 transition-all">
                  <div className="mb-3">{stat.icon}</div>
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="p-6 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <BookOpen size={18} className="text-indigo-400" /> Education
              </h3>
              <div className="space-y-4">
                {EDUCATION.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start border-l-2 border-indigo-500/20 pl-4">
                    <div>
                      <h4 className="font-semibold text-slate-200">{edu.degree}</h4>
                      <p className="text-sm text-slate-400">{edu.school}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-indigo-400">{edu.period}</p>
                      <p className="text-xs text-slate-500">{edu.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
