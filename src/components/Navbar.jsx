import React, { useState } from 'react';
import { Terminal, Cpu, Server, FileText, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Navbar({ activePosition, setActivePosition }) {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel hairline-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Identity */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-base tracking-tight text-slate-100 font-heading">
                ENGINEERING<span className="text-emerald-400">.PORTFOLIO</span>
              </span>
              <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>SYSTEM_READY :: GRIDGEIST_V2</span>
              </div>
            </div>
          </div>

          {/* Position Selector Switcher */}
          <div className="hidden md:flex items-center bg-slate-900/80 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setActivePosition('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activePosition === 'all'
                  ? 'bg-slate-800 text-slate-100 shadow-sm border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Projects
            </button>
            <button
              onClick={() => setActivePosition('backend')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activePosition === 'backend'
                  ? 'bg-cyan-950/80 text-cyan-300 shadow-sm border border-cyan-700/50'
                  : 'text-slate-400 hover:text-cyan-300'
              }`}
            >
              <Server className="w-3.5 h-3.5" />
              <span>Backend Developer</span>
              <span className="px-1.5 py-0.2 text-[10px] bg-cyan-500/20 text-cyan-300 rounded font-mono">2 Pos</span>
            </button>
            <button
              onClick={() => setActivePosition('ai')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activePosition === 'ai'
                  ? 'bg-emerald-950/80 text-emerald-300 shadow-sm border border-emerald-700/50'
                  : 'text-slate-400 hover:text-emerald-300'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>AI Specialist</span>
              <span className="px-1.5 py-0.2 text-[10px] bg-emerald-500/20 text-emerald-300 rounded font-mono">1 Pos</span>
            </button>
          </div>

          {/* Quick Navigation Links */}
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <a href="#projects" className="text-slate-300 hover:text-emerald-400 transition-colors hidden sm:block">
              Projects
            </a>
            <a href="#skills" className="text-slate-300 hover:text-emerald-400 transition-colors hidden sm:block">
              Skills Matrix
            </a>
            <a href="#attachments" className="text-slate-300 hover:text-emerald-400 transition-colors hidden md:block">
              Attachment Guide
            </a>
            <a 
              href="#contact" 
              className="px-3.5 py-1.5 rounded-md text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all shadow-md shadow-emerald-500/10 flex items-center space-x-1"
            >
              <span>Vercel Deploy</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </nav>

        </div>
      </div>
    </header>
  );
}
