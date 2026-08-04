import React from 'react';
import { Server, Cpu, Code2, ShieldCheck, Database, Layers, ArrowDown } from 'lucide-react';

export default function Hero({ activePosition, setActivePosition }) {
  return (
    <section className="relative gridgeist-bg py-16 lg:py-24 hairline-b overflow-hidden">
      
      {/* Structural Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Hero Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* System Status Tag */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-slate-300">PORTFOLIO_SYSTEM :: READY FOR RECRUITER AUDIT</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight font-heading">
              Backend Architecture <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500">
                & Applied AI Systems
              </span>
            </h1>

            {/* Governing Thesis */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans max-w-2xl">
              รวบรวมผลงานการพัฒนาโปรเจกต์จริงจากระบบในเครื่อง ครอบคลุมทั้งตำแหน่ง <strong className="text-cyan-300">Backend Developer (2 Positions)</strong> และ <strong className="text-emerald-300">AI Specialist (1 Position)</strong> ตั้งแต่ API Service, Database Schema, LLM Integration, Prompt Engineering ไปจนถึง Quant Trading Engine
            </p>

            {/* Target Position Filter Quick Switch */}
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => setActivePosition('backend')}
                className={`px-4 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-all flex items-center space-x-2 ${
                  activePosition === 'backend'
                    ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-200 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300'
                }`}
              >
                <Server className="w-4 h-4 text-cyan-400" />
                <span>Focus: Backend Developer (NestJS, TS, Postgres, Docker)</span>
              </button>

              <button
                onClick={() => setActivePosition('ai')}
                className={`px-4 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-all flex items-center space-x-2 ${
                  activePosition === 'ai'
                    ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200 shadow-lg shadow-emerald-500/10'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-300'
                }`}
              >
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>Focus: AI Specialist (Python, LLM, Vector, Prompt Eng)</span>
              </button>
            </div>

            {/* Key Skill Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
              <div className="space-y-1">
                <div className="text-xs text-slate-400 font-mono uppercase">API & DB</div>
                <div className="text-sm font-semibold text-slate-200">PostgreSQL / REST</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-slate-400 font-mono uppercase">Languages</div>
                <div className="text-sm font-semibold text-slate-200">Python / TypeScript</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-slate-400 font-mono uppercase">AI & LLM</div>
                <div className="text-sm font-semibold text-slate-200">Gemini/OpenAI/Ollama</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs text-slate-400 font-mono uppercase">DevOps</div>
                <div className="text-sm font-semibold text-slate-200">Docker / Vercel</div>
              </div>
            </div>

          </div>

          {/* Code Terminal Display (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-[#0b111e] border border-slate-800 shadow-2xl overflow-hidden font-mono text-xs">
              
              {/* Terminal Window Header */}
              <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  <span className="ml-2 text-slate-400 text-[11px]">system_audit.py — 80x24</span>
                </div>
                <span className="text-emerald-400 text-[11px] font-mono">LIVE_LOCAL_DATA</span>
              </div>

              {/* Terminal Content */}
              <div className="p-4 space-y-2 text-slate-300 leading-relaxed overflow-x-auto">
                <div className="text-slate-500"># Scanning local environment projects...</div>
                <div><span className="text-cyan-400">FOUND:</span> MoneyPrinterTurbo [Python, LLM, Docker]</div>
                <div><span className="text-cyan-400">FOUND:</span> Atlas SMC Trading Bot [ML, MT5, PineScript]</div>
                <div><span className="text-cyan-400">FOUND:</span> CVAT Backend [Django, Postgres, RBAC]</div>
                <div><span className="text-cyan-400">FOUND:</span> Unspoken Bond Quiz [TypeScript, Express, Zod]</div>
                <div><span className="text-cyan-400">FOUND:</span> MBTI Student Profiling [TF-IDF, Vector Space]</div>
                <div><span className="text-cyan-400">FOUND:</span> Movie Data Eng G06 [Scraping, Network Graph]</div>
                
                <div className="pt-2 border-t border-slate-800/80 text-emerald-400">
                  ✔ 8 Projects Verified & Portfolio Ready!
                </div>
                <div className="text-slate-400">
                  $ vercel --prod --yes
                </div>
                <div className="text-cyan-300 font-semibold animate-pulse">
                  ➜ Deployed to Vercel Cloud (Ready for Resume attachment)
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
