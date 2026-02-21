
import React, { useState, useMemo } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
}

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [filter, setFilter] = useState('All');
  
  // Normalize categories to prevent duplicates like "E commerce" and "E-commerce"
  const normalizeCategory = (cat: string) => {
    const trimmed = cat.trim();
    // Consolidate variations of E-commerce
    if (trimmed.toLowerCase().replace(/[\s-]/g, '') === 'ecommerce') {
      return 'E-commerce';
    }
    return trimmed;
  };

  const categories = useMemo(() => {
    const normalizedCats = projects.map(p => normalizeCategory(p.category));
    const uniqueCats = Array.from(new Set(normalizedCats));
    return ['All', ...uniqueCats];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter(p => normalizeCategory(p.category) === filter);
  }, [filter, projects]);

  return (
    <div className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="gradient-text">Projects</span></h2>
            <p className="text-slate-400">A collection of work spanning various industries and technologies.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <div key={project.id} className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all flex flex-col">
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-indigo-600/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-white rounded-full">
                      {normalizeCategory(project.category)}
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">{project.name}</h3>
                  <p className="text-slate-400 text-sm mb-6 line-clamp-2">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="text-[10px] font-bold text-slate-500 bg-slate-800 px-2 py-1 rounded border border-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      View Project <ExternalLink size={14} />
                    </a>
                    <a href={`https://${project.liveUrl}`} className="p-2 text-slate-500 hover:text-white transition-colors">
                      <Github size={18} />
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-slate-500 italic">
              No projects found in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Projects;
