import React, { useState } from 'react';
import { Code2, ChevronDown, ChevronUp, ExternalLink, FileText, CheckCircle, Terminal, Layers } from 'lucide-react';

export default function ProjectCard({ project, onSelectProject }) {
  const [showCode, setShowCode] = useState(false);

  // Category Color Configs
  const categoryBadge = {
    ai: { bg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30', label: 'AI Specialist' },
    backend: { bg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30', label: 'Backend Dev' },
    quant: { bg: 'bg-amber-500/10 text-amber-300 border-amber-500/30', label: 'Quant & Bot Trade' },
    data: { bg: 'bg-purple-500/10 text-purple-300 border-purple-500/30', label: 'Data Engineering' }
  }[project.category] || { bg: 'bg-slate-500/10 text-slate-300 border-slate-500/30', label: project.category };

  return (
    <div 
      className="gridgeist-card rounded-xl p-6 flex flex-col justify-between"
      data-category={project.category}
    >
      <div className="space-y-4">
        
        {/* Top Header & Badges */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${categoryBadge.bg}`}>
              {categoryBadge.label}
            </span>
            {project.roles.map((role, idx) => (
              <span key={idx} className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                {role}
              </span>
            ))}
          </div>

          <span className="text-[11px] font-mono text-slate-500 shrink-0">
            LOC: {project.path.split('\\').pop()}
          </span>
        </div>

        {/* Title & Subtitle */}
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-xs text-slate-400 font-mono mt-1">
            {project.subtitle}
          </p>
        </div>

        {/* Short Description */}
        <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        {/* Highlights Bullets */}
        <ul className="space-y-1.5 pt-2">
          {project.highlights.slice(0, 3).map((item, index) => (
            <li key={index} className="flex items-start space-x-2 text-xs text-slate-300">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-3 border-t border-slate-800/80">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="bg-slate-900/60 p-2 rounded border border-slate-800/60">
              <div className="text-[10px] text-slate-400 font-mono uppercase truncate">{metric.label}</div>
              <div className="text-xs font-bold text-slate-200 font-mono truncate">{metric.value}</div>
            </div>
          ))}
        </div>

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.techStack.map((tech, idx) => (
            <span key={idx} className="px-2 py-0.5 rounded text-[11px] bg-slate-900 text-slate-300 border border-slate-800">
              {tech}
            </span>
          ))}
        </div>

        {/* Expandable Code Snippet Drawer */}
        {showCode && (
          <div className="mt-4 pt-3 border-t border-slate-800 animate-fade-in">
            <div className="bg-[#0b101d] rounded-lg p-3 border border-slate-800 font-mono text-xs overflow-x-auto">
              <div className="text-[11px] text-slate-400 mb-2 flex items-center justify-between">
                <span>// Architecture Implementation Snippet</span>
                <span className="text-emerald-400">{project.techStack[0]}</span>
              </div>
              <pre className="text-slate-300 leading-normal">
                {project.codeSnippet}
              </pre>
            </div>
          </div>
        )}

      </div>

      {/* Action Footer Buttons */}
      <div className="pt-5 mt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
        <button
          onClick={() => setShowCode(!showCode)}
          className="px-3 py-1.5 rounded text-xs font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 flex items-center space-x-1.5 transition-all"
        >
          <Code2 className="w-3.5 h-3.5 text-cyan-400" />
          <span>{showCode ? 'Hide Code' : 'View Code Snippet'}</span>
          {showCode ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={() => onSelectProject(project)}
          className="px-3.5 py-1.5 rounded text-xs font-medium bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1 transition-all"
        >
          <span>Attachment Guide</span>
          <FileText className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
