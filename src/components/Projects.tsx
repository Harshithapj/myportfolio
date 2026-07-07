import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Code2, Layers, Check, ExternalLink, X, FolderGit2 } from 'lucide-react';
import { projectsList } from '../data';
import { Project } from '../types';

interface ProjectsProps {
  isDarkMode: boolean;
}

export default function Projects({ isDarkMode }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'ai-ml' | 'java-sql' | 'network-security'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filterTabs = [
    { id: 'all' as const, label: 'All Projects' },
    { id: 'ai-ml' as const, label: 'AI & Machine Learning' },
    { id: 'network-security' as const, label: 'Network & Cybersecurity' },
    { id: 'java-sql' as const, label: 'Java & SQL' },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? projectsList
      : projectsList.filter((proj) => proj.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-1/2 left-10 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-widest text-cyan-400 uppercase mb-2"
          >
            My engineering portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`text-3xl sm:text-5xl font-sans font-extrabold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Featured Projects
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer border ${
                activeCategory === tab.id
                  ? 'bg-gradient-to-r from-cyan-400/15 to-purple-600/15 border-cyan-400 text-cyan-400 font-bold'
                  : isDarkMode
                  ? 'border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 bg-slate-950/45'
                  : 'border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group relative flex flex-col justify-between rounded-2xl p-6 border backdrop-blur-md hover:scale-[1.02] hover:shadow-lg transition-all duration-300 ${
                  isDarkMode
                    ? 'bg-slate-900/35 border-slate-800/80 hover:border-cyan-400/30'
                    : 'bg-white border-slate-200 hover:border-blue-300'
                }`}
              >
                <div>
                  {/* Decorative Project Accent */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2.5 rounded-xl ${
                      isDarkMode ? 'bg-slate-950 text-cyan-400' : 'bg-slate-100 text-blue-600 shadow-inner'
                    }`}>
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 bg-slate-950/10 px-2 py-1 rounded">
                      {project.category.replace('-', ' ')}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl font-sans font-bold leading-snug tracking-tight mb-2.5 transition-colors group-hover:text-cyan-400 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {project.title}
                  </h3>

                  {/* Short Description */}
                  <p className={`text-sm leading-relaxed mb-6 ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-6">
                    {project.techStack.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider bg-cyan-950/20 border border-cyan-500/10 text-cyan-300"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono text-slate-400 bg-slate-950/20 border border-slate-800/40">
                        +{project.techStack.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Actions Row */}
                  <div className="flex items-center justify-between border-t border-slate-800/40 pt-4">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-mono font-semibold text-cyan-400 hover:text-cyan-300 cursor-pointer flex items-center gap-1.5 group/btn"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Engineering Details
                      <span className="group-hover/btn:translate-x-0.5 transition-transform">→</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dynamic Project Details Modal Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop blur */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
              />

              {/* Modal Body */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', duration: 0.4 }}
                className={`relative w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col ${
                  isDarkMode
                    ? 'bg-slate-900 border-slate-800 text-slate-300'
                    : 'bg-white border-slate-200 text-slate-700 shadow-xl'
                }`}
              >
                {/* Modal Header */}
                <div className="px-6 py-4 border-b border-slate-800/40 flex items-center justify-between bg-slate-950/15">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span className="text-xs font-mono text-cyan-400 font-bold">Project Deep Dive</span>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-1 rounded hover:bg-slate-800/50 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Content Scroll Area */}
                <div className="p-6 overflow-y-auto space-y-6 flex-1">
                  <div>
                    <h3 className={`text-2xl font-sans font-black tracking-tight ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {selectedProject.title}
                    </h3>
                    <span className="inline-block mt-2 px-2.5 py-1 rounded text-xs font-mono tracking-wide bg-gradient-to-r from-cyan-400/15 to-purple-600/15 text-cyan-400 border border-cyan-400/20">
                      Category: {selectedProject.category.replace('-', ' ')}
                    </span>
                  </div>

                  {/* Full narrative */}
                  <div className="space-y-2">
                    <h4 className={`text-sm font-sans font-extrabold uppercase tracking-wider ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      Description
                    </h4>
                    <p className="text-sm leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Checklist Features */}
                  <div className="space-y-3">
                    <h4 className={`text-sm font-sans font-extrabold uppercase tracking-wider ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      Core Features
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-2.5 text-sm">
                          <div className="w-5 h-5 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          </div>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack mapping */}
                  <div className="space-y-3 pt-2">
                    <h4 className={`text-sm font-sans font-extrabold uppercase tracking-wider ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      Technologies Integrated
                    </h4>
                    <div className="flex flex-wrap items-center gap-2">
                      {selectedProject.techStack.map((tag) => (
                        <div
                          key={tag}
                          className="px-3 py-1 rounded-md text-xs font-mono bg-slate-950/40 border border-slate-800 text-cyan-300 flex items-center gap-1.5"
                        >
                          <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                          {tag}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="px-6 py-4 border-t border-slate-800/40 bg-slate-950/15 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold border border-slate-800 hover:bg-slate-800/40 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      alert(`Demo of "${selectedProject.title}" initialized! Standard security prevents external ports, sandbox builds are running on simulated localhost.`);
                    }}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 text-white hover:opacity-90 transition-opacity cursor-pointer flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Launch Interactive Demo
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
