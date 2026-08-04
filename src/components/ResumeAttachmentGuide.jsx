import React from 'react';
import { FileText, Download, Link, Youtube, Github, CheckCircle2, FileCode, ArrowRight } from 'lucide-react';

export default function ResumeAttachmentGuide() {
  const attachmentList = [
    {
      role: "Backend Developer (2 Positions)",
      project: "Unspoken Bond Quiz App",
      attachment: "GitHub Repository / Vercel Live Link",
      icon: Github,
      desc: "โชว์ทักษะ TypeScript, Express.js REST API, Zod Schema Validation"
    },
    {
      role: "Backend Developer (2 Positions)",
      project: "CVAT Data Annotation Backend",
      attachment: "GitHub Repository Code Snippet",
      icon: FileCode,
      desc: "โชว์ทักษะ PostgreSQL Relational Schema, RBAC Auth, Docker Microservices"
    },
    {
      role: "AI Specialist (1 Position)",
      project: "MoneyPrinterTurbo",
      attachment: "GitHub Repo / Python Code Snippet",
      icon: Github,
      desc: "โชว์ทักษะ Multi-LLM API Integration, Prompt Engineering, Automation Pipeline"
    },
    {
      role: "AI Specialist & Quant",
      project: "Atlas SMC & Forex Trading Bot",
      attachment: "Python ML Script & PineScript Gist",
      icon: FileCode,
      desc: "โชว์ทักษะ Time-Series ML Ensemble, Meta-Labeling, MT5 Real-time API Execution"
    },
    {
      role: "AI Specialist & Data Eng",
      project: "Movie Review Data Analytics G06",
      attachment: "รายงานการวิเคราะห์ข้อมูล G06.pdf + YouTube Link",
      icon: Youtube,
      desc: "โชว์ทักษะ Data Preprocessing, Web Scraping, Network Graph Recommendation Engine"
    },
    {
      role: "AI Specialist",
      project: "MBTI Student Profiling Analytics",
      attachment: "Jupyter Notebook (.ipynb) / Model Specs",
      icon: FileText,
      desc: "โชว์ทักษะ Student Profiling, TF-IDF Vectorization, NLP Classification"
    }
  ];

  return (
    <section id="attachments" className="py-16 bg-[#070a11] hairline-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 uppercase tracking-widest mb-1">
              <FileText className="w-4 h-4" />
              <span>Resume Attachment Master Guide</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
              งานที่แนะนำให้แนบไปพร้อมกับ Resume
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              คู่มือเลือกลิงก์และไฟล์แนบที่ตรงกับความต้องการของกรรมการคัดเลือกแต่ละตำแหน่ง
            </p>
          </div>
        </div>

        {/* Attachment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {attachmentList.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="gridgeist-card rounded-xl p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-slate-900 text-emerald-300 border border-emerald-500/30">
                      {item.role}
                    </span>
                    <IconComponent className="w-4 h-4 text-slate-400" />
                  </div>

                  <h3 className="text-lg font-bold text-white font-heading">
                    {item.project}
                  </h3>

                  <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800 space-y-1">
                    <div className="text-[10px] text-slate-400 font-mono uppercase">สิ่งที่ควรแนบ:</div>
                    <div className="text-xs font-semibold text-cyan-300 flex items-center space-x-1.5">
                      <Link className="w-3.5 h-3.5" />
                      <span>{item.attachment}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-emerald-400">
                  <span className="flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Ready to attach</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
