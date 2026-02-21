
import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Skill } from '../types';

interface SkillsProps {
  skills: Skill[];
}

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  return (
    <div className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical <span className="gradient-text">Skills</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive set of tools and technologies I use to build robust, modern web solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {skills && skills.length > 0 ? (
            skills.map((skill, idx) => (
              <div 
                key={`${skill.name}-${idx}`} 
                className="group p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:bg-slate-800/50 hover:border-indigo-500/50 transition-all flex flex-col items-center justify-center text-center shadow-lg animate-in fade-in duration-500"
              >
                <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-2xl bg-slate-800 group-hover:bg-indigo-500/10 transition-colors border border-slate-700 group-hover:border-indigo-500/30">
                  <span className="text-2xl font-bold text-slate-300 group-hover:text-indigo-400 uppercase">
                    {skill.name ? skill.name.substring(0, 2) : '??'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-200">{skill.name}</h3>
                <p className="mt-2 text-xs text-slate-500 uppercase tracking-widest font-semibold flex items-center gap-1">
                  Proficient <ShieldCheck size={12} className="text-indigo-500" />
                </p>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center p-12 bg-slate-900/50 rounded-2xl border border-dashed border-slate-800 text-slate-500">
              No skills added yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Skills;
