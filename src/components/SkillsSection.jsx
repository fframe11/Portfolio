import React from 'react';
import { TECHNICAL_SKILLS } from '../data/projectsData';
import { Server, Cpu, CheckCircle2, ShieldCheck, Terminal, Layers } from 'lucide-react';

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 bg-[#080c14] hairline-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 text-xs font-mono text-cyan-400 uppercase tracking-widest bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800">
            <Terminal className="w-3.5 h-3.5" />
            <span>Target Competencies Matrix</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Technical Skills Alignment
          </h2>
          <p className="text-sm text-slate-400">
            เปรียบเทียบทักษะทางเทคนิคของแต่ละตำแหน่ง เพื่อสร้างความมั่นใจแก่ผู้ประเมินสัมภาษณ์งาน
          </p>
        </div>

        {/* 2-Column Skills Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Column 1: Backend Developer (2 Positions) */}
          <div className="gridgeist-card rounded-2xl p-6 sm:p-8 space-y-6" data-category="backend">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-heading">Backend Developer</h3>
                  <span className="text-xs text-slate-400 font-mono">Target: 2 Open Positions</span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                PASSED AUDIT
              </span>
            </div>

            <div className="space-y-4">
              {TECHNICAL_SKILLS.backend.map((skill, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-semibold text-slate-200">{skill.name}</span>
                    <span className="text-cyan-400">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <div className="text-[11px] text-slate-400 font-sans">{skill.desc}</div>
                </div>
              ))}
            </div>

            {/* Requirement Matching Bullets */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <div className="text-xs font-mono text-slate-400 uppercase">Requirement Coverage:</div>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>NestJS / Node / Express</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>TypeScript & Type Safety</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>PostgreSQL Database</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Docker Containerization</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: AI Specialist (1 Position) */}
          <div className="gridgeist-card rounded-2xl p-6 sm:p-8 space-y-6" data-category="ai">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-heading">AI Specialist</h3>
                  <span className="text-xs text-slate-400 font-mono">Target: 1 Open Position</span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                PASSED AUDIT
              </span>
            </div>

            <div className="space-y-4">
              {TECHNICAL_SKILLS.ai.map((skill, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-semibold text-slate-200">{skill.name}</span>
                    <span className="text-emerald-400">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <div className="text-[11px] text-slate-400 font-sans">{skill.desc}</div>
                </div>
              ))}
            </div>

            {/* Requirement Matching Bullets */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <div className="text-xs font-mono text-slate-400 uppercase">Requirement Coverage:</div>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Student Profiling Engine</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>LLM API & Prompt Eng</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Semantic & Vector Search</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Python & Quant Algorithms</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
