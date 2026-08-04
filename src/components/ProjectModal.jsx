import React, { useState } from 'react';
import { X, Copy, Check, FileText, Code2, Folder, ExternalLink, Sparkles } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedResume, setCopiedResume] = useState(false);

  if (!project) return null;

  // Format bullet text for resume copying
  const resumeBulletsText = `Project: ${project.title}
Role Alignment: ${project.roles.join(', ')}
Tech Stack: ${project.techStack.join(', ')}
Key Accomplishments:
${project.highlights.map(h => `- ${h}`).join('\n')}
Attachment: ${project.attachmentType} (${project.attachInstruction})`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(project.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyResume = () => {
    navigator.clipboard.writeText(resumeBulletsText);
    setCopiedResume(true);
    setTimeout(() => setCopiedResume(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div 
        className="bg-[#0e1526] border border-slate-700/80 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6 p-6 relative text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-slate-900 border border-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-10">
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              {project.category.toUpperCase()}
            </span>
            {project.roles.map((r, i) => (
              <span key={i} className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                {r}
              </span>
            ))}
          </div>
          <h2 className="text-2xl font-bold text-white font-heading">
            {project.title}
          </h2>
          <p className="text-xs font-mono text-slate-400 flex items-center space-x-1">
            <Folder className="w-3.5 h-3.5 text-cyan-400" />
            <span>Path: {project.path}</span>
          </p>
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-4 text-sm text-slate-300 leading-relaxed border-t border-slate-800 pt-4">
          <p>{project.details}</p>

          {/* Key Highlights */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase text-emerald-400 tracking-wider">Key Engineering Accomplishments</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.highlights.map((h, i) => (
                <div key={i} className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 text-xs flex items-start space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Code Snippet Box */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 flex items-center space-x-1.5">
              <Code2 className="w-4 h-4 text-cyan-400" />
              <span>Production Implementation Code Snippet</span>
            </span>
            <button
              onClick={handleCopyCode}
              className="px-2.5 py-1 rounded text-xs font-mono bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center space-x-1 transition-all"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>

          <div className="bg-[#070b14] rounded-xl p-4 border border-slate-800 font-mono text-xs overflow-x-auto text-slate-300 leading-relaxed">
            <pre>{project.codeSnippet}</pre>
          </div>
        </div>

        {/* Resume Attachment Guidance Box */}
        <div className="bg-slate-900/90 rounded-xl p-4 border border-emerald-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-emerald-300 font-semibold text-xs font-mono">
              <FileText className="w-4 h-4" />
              <span>HOW TO ATTACH THIS TO RESUME / PORTFOLIO</span>
            </div>

            <button
              onClick={handleCopyResume}
              className="px-3 py-1 rounded text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all flex items-center space-x-1 shadow-md shadow-emerald-500/20"
            >
              {copiedResume ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedResume ? 'Copied Resume Text!' : 'Copy Resume Bullet Text'}</span>
            </button>
          </div>

          <div className="text-xs text-slate-300 space-y-1 font-sans">
            <div><strong>Attachment Format:</strong> <span className="text-cyan-300">{project.attachmentType}</span></div>
            <div><strong>Instruction:</strong> {project.attachInstruction}</div>
          </div>
        </div>

      </div>
    </div>
  );
}
