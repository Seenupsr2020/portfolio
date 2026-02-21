
import React, { useState } from 'react';
import { X, Plus, Trash2, Save, LogOut, Check, Edit2, RotateCcw, ExternalLink, LayoutGrid, Briefcase, Award, Zap, Image as ImageIcon } from 'lucide-react';
import { Skill, Certification, Project } from '../types';

interface AdminPanelProps {
  onClose: () => void;
  skills: Skill[];
  setSkills: React.Dispatch<React.SetStateAction<Skill[]>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  experience: any[];
  setExperience: React.Dispatch<React.SetStateAction<any[]>>;
  certifications: Certification[];
  setCertifications: React.Dispatch<React.SetStateAction<Certification[]>>;
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  onClose, 
  skills, setSkills, 
  projects, setProjects,
  experience, setExperience, 
  certifications, setCertifications,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<'skills' | 'projects' | 'experience' | 'certs'>('projects');
  const [showSuccess, setShowSuccess] = useState(false);

  // Edit states
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const [editingExpId, setEditingExpId] = useState<number | null>(null);
  const [editingCertIndex, setEditingCertIndex] = useState<number | null>(null);

  // Form states
  const [newSkill, setNewSkill] = useState('');
  const [newCert, setNewCert] = useState({ title: '', issuer: '', date: '', image: '' });
  
  const [newExp, setNewExp] = useState({ 
    title: '', company: '', period: '', location: '', type: 'Full time', points: '', color: 'indigo' 
  });
  
  const [newProj, setNewProj] = useState({
    name: '', description: '', technologies: '', liveUrl: '', image: '', category: 'General'
  });

  const triggerSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const resetExpForm = () => {
    setNewExp({ title: '', company: '', period: '', location: '', type: 'Full time', points: '', color: 'indigo' });
    setEditingExpId(null);
  };

  const resetProjForm = () => {
    setNewProj({ name: '', description: '', technologies: '', liveUrl: '', image: '', category: 'General' });
    setEditingProjectId(null);
  };

  const resetCertForm = () => {
    setNewCert({ title: '', issuer: '', date: '', image: '' });
    setEditingCertIndex(null);
  };

  const removeItem = (type: string, id: number | string = '', index?: number) => {
    if (type === 'skill' && index !== undefined) {
      setSkills(prev => prev.filter((_, i) => i !== index));
      triggerSuccess();
    } else if (type === 'project') {
      setProjects(prev => prev.filter(p => p.id !== id));
      triggerSuccess();
    } else if (type === 'exp') {
      setExperience(prev => prev.filter(e => e.id !== id));
      triggerSuccess();
    } else if (type === 'cert' && index !== undefined) {
      setCertifications(prev => prev.filter((_, i) => i !== index));
      triggerSuccess();
    }
  };

  const startEditProj = (proj: Project) => {
    setNewProj({
      name: proj.name,
      description: proj.description,
      technologies: proj.technologies.join(', '),
      liveUrl: proj.liveUrl,
      image: proj.image,
      category: proj.category
    });
    setEditingProjectId(proj.id);
  };

  const startEditExp = (exp: any) => {
    setNewExp({
      title: exp.title,
      company: exp.company,
      period: exp.period,
      location: exp.location,
      type: exp.type,
      points: Array.isArray(exp.points) ? exp.points.join('\n') : exp.points,
      color: exp.color || 'indigo'
    });
    setEditingExpId(exp.id);
  };

  const startEditCert = (cert: Certification, index: number) => {
    setNewCert({
      title: cert.title,
      issuer: cert.issuer,
      date: cert.date,
      image: cert.image || ''
    });
    setEditingCertIndex(index);
  };

  const addItem = (type: string) => {
    if (type === 'skill' && newSkill.trim()) {
      setSkills(prev => [...prev, { name: newSkill.trim(), icon: 'custom', level: 100 }]);
      setNewSkill('');
      triggerSuccess();
    } else if (type === 'cert' && newCert.title.trim()) {
      if (editingCertIndex !== null) {
        setCertifications(prev => prev.map((c, i) => i === editingCertIndex ? { ...newCert } : c));
      } else {
        setCertifications(prev => [...prev, { ...newCert }]);
      }
      resetCertForm();
      triggerSuccess();
    } else if (type === 'exp' && newExp.title.trim()) {
      const pointsArray = typeof newExp.points === 'string' ? newExp.points.split('\n').filter(p => p.trim()) : newExp.points;
      if (editingExpId !== null) {
        setExperience(prev => prev.map(e => e.id === editingExpId ? { ...newExp, id: editingExpId, points: pointsArray } : e));
      } else {
        setExperience(prev => [{ ...newExp, id: Date.now(), points: pointsArray }, ...prev]);
      }
      resetExpForm();
      triggerSuccess();
    } else if (type === 'project' && newProj.name.trim()) {
      const techArray = newProj.technologies.split(',').map(t => t.trim()).filter(t => t);
      const imageUrl = newProj.image || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop";
      
      let liveUrl = newProj.liveUrl.trim();
      if (liveUrl && !liveUrl.startsWith('http') && liveUrl !== '#') {
        liveUrl = `https://${liveUrl}`;
      }
      liveUrl = liveUrl || "#";
      
      if (editingProjectId !== null) {
        setProjects(prev => prev.map(p => p.id === editingProjectId ? { ...newProj, id: editingProjectId, technologies: techArray, image: imageUrl, liveUrl } : p));
      } else {
        setProjects(prev => [{ ...newProj, id: Date.now(), technologies: techArray, image: imageUrl, liveUrl }, ...prev]);
      }
      resetProjForm();
      triggerSuccess();
    }
  };

  const tabs = [
    { id: 'projects', label: 'Projects', icon: LayoutGrid, count: projects.length },
    { id: 'skills', label: 'Skills', icon: Zap, count: skills.length },
    { id: 'experience', label: 'Experience', icon: Briefcase, count: experience.length },
    { id: 'certs', label: 'Certs', icon: Award, count: certifications.length }
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md text-left">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-5xl h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        
        {/* Fixed Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900 shrink-0">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <LayoutGrid className="text-indigo-400" size={24} /> Portfolio Manager
            </h2>
            <p className="text-slate-400 text-sm">Create, Update, and Delete portfolio content</p>
          </div>
          <div className="flex items-center gap-3">
            {showSuccess && (
              <span className="flex items-center gap-1 text-emerald-400 text-xs font-bold uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full">
                <Check size={14} /> Saved
              </span>
            )}
            <button onClick={onLogout} className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-red-400 uppercase tracking-widest border border-slate-800 hover:border-red-900/30 rounded-lg transition-all">Logout</button>
            <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors"><X size={24} className="text-slate-400" /></button>
          </div>
        </div>

        {/* Persistent Tab Navigation */}
        <div className="bg-slate-950/50 border-b border-slate-800 flex items-center px-4 overflow-x-auto no-scrollbar shrink-0">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`relative flex items-center gap-2 px-6 py-4 text-sm font-bold transition-all whitespace-nowrap ${activeTab === tab.id ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}>
              <tab.icon size={16} /> {tab.label}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${activeTab === tab.id ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-600'}`}>{tab.count}</span>
              {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 shadow-[0_-2px_8px_rgba(99,102,241,0.5)]"></div>}
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-slate-900/40">
          
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="flex gap-4">
                <input type="text" value={newSkill} onChange={(e) => setNewSkill(e.target.value)} className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="New Skill (e.g. React Native)" />
                <button onClick={() => addItem('skill')} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center gap-2"><Plus size={20} /> Add</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {skills.map((skill, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700 group hover:border-slate-600 transition-colors">
                    <span className="font-bold text-slate-200">{skill.name}</span>
                    <button onClick={() => removeItem('skill', '', i)} className="text-slate-600 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-8">
              <div className={`p-6 rounded-2xl border transition-all space-y-4 ${editingProjectId ? 'bg-indigo-500/5 border-indigo-500/50 ring-1 ring-indigo-500/20' : 'bg-slate-800/30 border-slate-700'}`}>
                <div className="flex justify-between items-center">
                  <h3 className="text-white font-bold flex items-center gap-2">{editingProjectId ? <><Edit2 size={18} /> Edit Project</> : <><Plus size={18} /> Add New Project</>}</h3>
                  {editingProjectId && <button onClick={resetProjForm} className="text-xs text-slate-400 hover:text-white flex items-center gap-1 uppercase tracking-widest font-bold"><RotateCcw size={12} /> Cancel</button>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Project Name" value={newProj.name} onChange={(e) => setNewProj({...newProj, name: e.target.value})} />
                  <input className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Category" value={newProj.category} onChange={(e) => setNewProj({...newProj, category: e.target.value})} />
                  <input className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Tech (comma separated)" value={newProj.technologies} onChange={(e) => setNewProj({...newProj, technologies: e.target.value})} />
                  <input className="bg-slate-800 border border-indigo-500/30 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Live URL" value={newProj.liveUrl} onChange={(e) => setNewProj({...newProj, liveUrl: e.target.value})} />
                  <input className="col-span-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Image URL" value={newProj.image} onChange={(e) => setNewProj({...newProj, image: e.target.value})} />
                </div>
                <textarea className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white h-24 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Description" value={newProj.description} onChange={(e) => setNewProj({...newProj, description: e.target.value})}></textarea>
                <button onClick={() => addItem('project')} className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all">{editingProjectId ? <Save size={20} /> : <Plus size={20} />} {editingProjectId ? 'Update Project' : 'Add Project'}</button>
              </div>
              <div className="grid gap-4">
                {projects.map((proj) => (
                  <div key={proj.id} className="p-4 bg-slate-800/40 rounded-xl border border-slate-700 flex justify-between items-center group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-slate-700 overflow-hidden"><img src={proj.image} alt="" className="w-full h-full object-cover" /></div>
                      <div><h4 className="font-bold text-white">{proj.name}</h4><p className="text-xs text-slate-500 truncate max-w-xs">{proj.liveUrl}</p></div>
                    </div>
                    <div className="flex gap-1">
                      <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-500 hover:text-emerald-400"><ExternalLink size={18} /></a>
                      <button onClick={() => startEditProj(proj)} className="p-2 text-slate-500 hover:text-indigo-400"><Edit2 size={18} /></button>
                      <button onClick={() => removeItem('project', proj.id)} className="p-2 text-slate-500 hover:text-red-400"><Trash2 size={18} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'certs' && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border transition-all space-y-4 ${editingCertIndex !== null ? 'bg-indigo-500/5 border-indigo-500/50 ring-1 ring-indigo-500/20' : 'bg-slate-800/30 border-slate-700'}`}>
                <div className="flex justify-between items-center">
                  <h3 className="text-white font-bold flex items-center gap-2">{editingCertIndex !== null ? <><Edit2 size={18} /> Update Certificate</> : <><Award size={18} /> Add New Certificate</>}</h3>
                  {editingCertIndex !== null && <button onClick={resetCertForm} className="text-xs text-slate-400 hover:text-white flex items-center gap-1 uppercase tracking-widest font-bold"><RotateCcw size={12} /> Cancel</button>}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase font-bold tracking-widest">Certificate Title</label>
                    <input className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. Web Development Professional" value={newCert.title} onChange={(e) => setNewCert({...newCert, title: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase font-bold tracking-widest">Issuer</label>
                    <input className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. Tuticorin Internship" value={newCert.issuer} onChange={(e) => setNewCert({...newCert, issuer: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase font-bold tracking-widest">Date</label>
                    <input className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. 2024" value={newCert.date} onChange={(e) => setNewCert({...newCert, date: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 uppercase font-bold tracking-widest flex items-center gap-1">Image URL <ImageIcon size={12} /></label>
                    <input className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500" placeholder="e.g. https://link-to-cert.jpg" value={newCert.image} onChange={(e) => setNewCert({...newCert, image: e.target.value})} />
                  </div>
                </div>
                <button onClick={() => addItem('cert')} className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${editingCertIndex !== null ? 'bg-indigo-500' : 'bg-indigo-600 hover:bg-indigo-700'} text-white`}>
                  {editingCertIndex !== null ? <Save size={20} /> : <Plus size={20} />} {editingCertIndex !== null ? 'Update Certificate' : 'Add Certificate'}
                </button>
              </div>
              <div className="grid gap-4">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2">Existing Certificates</h3>
                {certifications.map((cert, i) => (
                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${editingCertIndex === i ? 'bg-indigo-500/10 border-indigo-500/50' : 'bg-slate-800/40 border-slate-700 hover:bg-slate-800/60'}`}>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-slate-700 flex items-center justify-center overflow-hidden shrink-0 border border-slate-600">
                        {cert.image ? <img src={cert.image} alt="" className="w-full h-full object-cover" /> : <Award className="text-slate-500" size={20} />}
                      </div>
                      <div>
                        <h4 className="font-bold text-white">{cert.title}</h4>
                        <p className="text-xs text-slate-500">{cert.issuer} • {cert.date}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {cert.image && <a href={cert.image} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-500 hover:text-emerald-400" title="View"><ExternalLink size={18} /></a>}
                      <button onClick={() => startEditCert(cert, i)} className="p-2 text-slate-500 hover:text-indigo-400" title="Edit"><Edit2 size={18} /></button>
                      <button onClick={() => removeItem('cert', '', i)} className="p-2 text-slate-500 hover:text-red-400" title="Delete"><Trash2 size={18} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border transition-all space-y-4 ${editingExpId ? 'bg-indigo-500/5 border-indigo-500/50 ring-1 ring-indigo-500/20' : 'bg-slate-800/30 border-slate-700'}`}>
                <div className="flex justify-between items-center">
                  <h3 className="text-white font-bold">{editingExpId ? 'Update Experience' : 'Add Experience'}</h3>
                  {editingExpId && <button onClick={resetExpForm} className="text-xs text-slate-400 hover:text-white flex items-center gap-1 uppercase tracking-widest font-bold"><RotateCcw size={12} /> Cancel</button>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Title" value={newExp.title} onChange={(e) => setNewExp({...newExp, title: e.target.value})} />
                  <input className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Company" value={newExp.company} onChange={(e) => setNewExp({...newExp, company: e.target.value})} />
                </div>
                <textarea className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white h-24 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Points (one per line)" value={newExp.points} onChange={(e) => setNewExp({...newExp, points: e.target.value})}></textarea>
                <button onClick={() => addItem('exp')} className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold">{editingExpId ? 'Update' : 'Add'} Experience</button>
              </div>
              <div className="space-y-3">
                {experience.map((exp) => (
                  <div key={exp.id} className={`p-4 rounded-xl border flex justify-between items-center ${editingExpId === exp.id ? 'bg-indigo-500/10 border-indigo-500/50' : 'bg-slate-800/40 border-slate-700'}`}>
                    <div><h4 className="font-bold text-white">{exp.title}</h4><p className="text-xs text-slate-500">{exp.company}</p></div>
                    <div className="flex gap-2">
                      <button onClick={() => startEditExp(exp)} className="p-2 text-slate-500 hover:text-indigo-400"><Edit2 size={18} /></button>
                      <button onClick={() => removeItem('exp', exp.id)} className="p-2 text-slate-500 hover:text-red-400"><Trash2 size={18} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-900 text-center shrink-0">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Local storage sync active</p>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
