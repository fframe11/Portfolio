import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import { PROJECTS_DATA } from '../data/projectsData';
import { Filter, Layers, Server, Cpu, TrendingUp, Database } from 'lucide-react';

export default function ProjectGrid({ activePosition, onSelectProject }) {
  const [filterCategory, setFilterCategory] = useState('all');

  // Combine position switcher filter & tab category filter
  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    // Check Position Role Filter
    if (activePosition === 'backend') {
      if (!proj.roles.includes('Backend Developer') && proj.category !== 'backend') return false;
    } else if (activePosition === 'ai') {
      if (!proj.roles.includes('AI Specialist') && proj.category !== 'ai') return false;
    }

    // Check Tab Category Filter
    if (filterCategory !== 'all' && proj.category !== filterCategory) return false;

    return true;
  });

  return (
    <section id="projects" className="py-16 bg-[#070a11] hairline-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 uppercase tracking-widest mb-1">
              <Layers className="w-4 h-4" />
              <span>Verified Local Codebases</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
              Featured Project Artifacts
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              คัดสรรผลงานที่มีอยู่ในระบบเครื่องจริง แสดงซอร์สโค้ด เมตริก และวิธีแนบใน Resume
            </p>
          </div>

          {/* Filter Category Tabs */}
          <div className="flex flex-wrap gap-2 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setFilterCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filterCategory === 'all'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All ({PROJECTS_DATA.length})
            </button>
            <button
              onClick={() => setFilterCategory('backend')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filterCategory === 'backend'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-800'
                  : 'text-slate-400 hover:text-cyan-300'
              }`}
            >
              <Server className="w-3.5 h-3.5" />
              <span>Backend</span>
            </button>
            <button
              onClick={() => setFilterCategory('ai')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filterCategory === 'ai'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  : 'text-slate-400 hover:text-emerald-300'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>AI & LLM</span>
            </button>
            <button
              onClick={() => setFilterCategory('quant')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filterCategory === 'quant'
                  ? 'bg-amber-950 text-amber-300 border border-amber-800'
                  : 'text-slate-400 hover:text-amber-300'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Quant & Bot</span>
            </button>
            <button
              onClick={() => setFilterCategory('data')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filterCategory === 'data'
                  ? 'bg-purple-950 text-purple-300 border border-purple-800'
                  : 'text-slate-400 hover:text-purple-300'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Data Eng</span>
            </button>
          </div>
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-slate-900/40 rounded-xl border border-slate-800 space-y-3">
            <Filter className="w-8 h-8 text-slate-500 mx-auto" />
            <div className="text-slate-300 font-medium text-sm">ไม่พบโปรเจกต์ในหมวดหมู่นี้</div>
            <button
              onClick={() => { setFilterCategory('all'); }}
              className="text-xs text-emerald-400 hover:underline font-mono"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
