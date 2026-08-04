import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import SkillsSection from './components/SkillsSection';
import ResumeAttachmentGuide from './components/ResumeAttachmentGuide';
import ProjectModal from './components/ProjectModal';
import Footer from './components/Footer';

export default function App() {
  const [activePosition, setActivePosition] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-[#070a11] text-slate-200 selection:bg-emerald-500/30 selection:text-emerald-300">
      
      {/* Navigation */}
      <Navbar 
        activePosition={activePosition} 
        setActivePosition={setActivePosition} 
      />

      {/* Hero Banner */}
      <Hero 
        activePosition={activePosition} 
        setActivePosition={setActivePosition} 
      />

      {/* Featured Projects Grid */}
      <ProjectGrid 
        activePosition={activePosition} 
        onSelectProject={(proj) => setSelectedProject(proj)} 
      />

      {/* Skills Matrix Section */}
      <SkillsSection />

      {/* Attachment Guidance Guide */}
      <ResumeAttachmentGuide />

      {/* Footer */}
      <Footer />

      {/* Detailed Project Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

    </div>
  );
}
