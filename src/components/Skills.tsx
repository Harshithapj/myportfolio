import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Coffee,
  Terminal,
  Cpu,
  Code2,
  Palette,
  Database,
  Network,
  Shuffle,
  GitCommit,
  Server,
  Globe,
  Layout,
  Lightbulb,
  Users,
  MessageSquare,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { skillCategories } from '../data';

interface SkillsProps {
  isDarkMode: boolean;
}

// Icon Mapping
const iconMap: Record<string, any> = {
  Coffee: Coffee,
  Terminal: Terminal,
  Cpu: Cpu,
  Code2: Code2,
  Palette: Palette,
  Database: Database,
  Network: Network,
  Shuffle: Shuffle,
  GitCommit: GitCommit,
  Server: Server,
  Globe: Globe,
  Layout: Layout,
  Lightbulb: Lightbulb,
  Users: Users,
  MessageSquare: MessageSquare,
  Sparkles: Sparkles,
};

export default function Skills({ isDarkMode }: SkillsProps) {
  const categories = ['All', ...skillCategories.map((c) => c.category)];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCategories =
    activeCategory === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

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
            My Technical Arsenal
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
            Skills & Expertise
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer border ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-cyan-400/15 to-purple-600/15 border-cyan-400 text-cyan-400 shadow-md shadow-cyan-950/20 font-bold'
                  : isDarkMode
                  ? 'border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 bg-slate-950/45'
                  : 'border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="space-y-12">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((group) => (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className={`rounded-2xl p-6 sm:p-8 border backdrop-blur-md ${
                  isDarkMode
                    ? 'bg-slate-900/40 border-slate-800/80 shadow-2xl shadow-cyan-950/5'
                    : 'bg-white/60 border-slate-200 shadow-xl'
                }`}
              >
                {/* Category Header */}
                <h3 className={`text-lg font-sans font-bold mb-6 flex items-center gap-2 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  <ChevronRight className="w-4 h-4 text-cyan-400" />
                  {group.category}
                </h3>

                {/* Category Skills */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.skills.map((skill, sIdx) => {
                    const IconComponent = iconMap[skill.iconName] || Code2;
                    return (
                      <div
                        key={skill.name}
                        className={`p-4 rounded-xl border transition-all duration-300 group ${
                          isDarkMode
                            ? 'bg-slate-950/50 border-slate-900 hover:border-slate-800 hover:bg-slate-950/80'
                            : 'bg-slate-50 border-slate-100 hover:border-slate-200 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`p-2 rounded-lg transition-transform group-hover:scale-110 ${
                            isDarkMode ? 'bg-slate-900 text-cyan-400' : 'bg-white text-blue-600 shadow-sm'
                          }`}>
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <h4 className={`text-sm font-semibold tracking-wide ${
                              isDarkMode ? 'text-slate-200' : 'text-slate-800'
                            }`}>
                              {skill.name}
                            </h4>
                          </div>
                          <span className="text-xs font-mono font-medium text-cyan-400">{skill.level}%</span>
                        </div>

                        {/* Progress Bar Container */}
                        <div className={`h-1.5 w-full rounded-full overflow-hidden ${
                          isDarkMode ? 'bg-slate-900' : 'bg-slate-200'
                        }`}>
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: sIdx * 0.05 }}
                            className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
