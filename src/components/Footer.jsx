import React from 'react';
import { Terminal, CheckCircle2, ArrowUpRight, Github, Mail, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#05080f] text-slate-400 border-t border-slate-800/80 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Col 1 */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center space-x-2 font-heading font-bold text-white text-lg">
              <Terminal className="w-5 h-5 text-emerald-400" />
              <span>ENGINEERING PORTFOLIO</span>
            </div>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Designed with Gridgeist System System — Rational Grid Layout, Type Hierarchy, Authentic Code Evidence, and Full Accessibility. Ready for 1-click Vercel Deployment.
            </p>
          </div>

          {/* Col 2 */}
          <div className="md:col-span-6 flex flex-col md:items-end justify-between space-y-4">
            
            {/* Vercel Status Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>DEPLOYMENT_READY :: VERCEL</span>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center space-x-4 text-xs font-mono">
              <span className="text-emerald-400 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Backend Developer (2 Pos)</span>
              </span>
              <span className="text-cyan-400 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>AI Specialist (1 Pos)</span>
              </span>
            </div>

          </div>

        </div>

        <div className="border-t border-slate-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono">
          <div>© {new Date().getFullYear()} Developer Engineering Portfolio. Built with Vite, React & Gridgeist.</div>
          <div>Location: C:\Users\ffram\developer-portfolio</div>
        </div>

      </div>
    </footer>
  );
}
