import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Calendar, Award, CheckCircle2 } from 'lucide-react';
import { educationHistory, internshipHistory } from '../data';

interface EducationExperienceProps {
  isDarkMode: boolean;
}

export default function EducationExperience({ isDarkMode }: EducationExperienceProps) {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Background glow meshes */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-blue-500/5 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-purple-500/5 blur-[130px] pointer-events-none" />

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
            My Journey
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
            Education & Internships
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Dual Column Timelines */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Column 1: Education */}
          <div id="education-column" className="space-y-10">
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-cyan-950/40 text-cyan-400 border border-cyan-500/20' : 'bg-blue-100 text-blue-600'}`}>
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className={`text-2xl font-sans font-extrabold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Academic Milestones
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-0.5">Formal degrees and schools</p>
              </div>
            </div>

            {/* Timeline thread container */}
            <div className="relative border-l border-slate-800 pl-6 sm:pl-8 ml-6 space-y-12">
              {educationHistory.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative group"
                >
                  {/* Glowing Node Point */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-6 h-6 rounded-full bg-slate-950 border-2 border-cyan-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-cyan-400/25 transition-all">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  </div>

                  {/* Card Content */}
                  <div className={`rounded-xl p-6 border backdrop-blur-md group-hover:shadow-md transition-all duration-300 ${
                    isDarkMode
                      ? 'bg-slate-900/35 border-slate-800/80 hover:border-cyan-400/30'
                      : 'bg-white border-slate-200 hover:border-blue-300'
                  }`}>
                    {/* Period Badge */}
                    <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </div>

                    <h4 className={`text-lg font-sans font-bold leading-tight ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {item.title}
                    </h4>

                    <p className={`text-sm font-semibold mt-1.5 ${
                      isDarkMode ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      {item.institution}
                    </p>

                    {item.subtitle && (
                      <p className="text-xs text-slate-400 font-mono mt-0.5">{item.subtitle}</p>
                    )}

                    {item.grade && (
                      <div className="inline-flex items-center gap-1.5 mt-3 px-2.5 py-1 rounded-md text-xs font-mono bg-purple-950/45 border border-purple-500/20 text-purple-300">
                        <Award className="w-3.5 h-3.5 text-purple-400" />
                        {item.grade}
                      </div>
                    )}

                    {item.description && (
                      <p className={`text-sm leading-relaxed mt-4 ${
                        isDarkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        {item.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column 2: Experience / Internships */}
          <div id="experience-column" className="space-y-10">
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-3 rounded-xl ${isDarkMode ? 'bg-purple-950/40 text-purple-400 border border-purple-500/20' : 'bg-purple-100 text-purple-600'}`}>
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className={`text-2xl font-sans font-extrabold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Industry Experience
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-0.5">Professional internships</p>
              </div>
            </div>

            {/* Timeline thread container */}
            <div className="relative border-l border-slate-800 pl-6 sm:pl-8 ml-6 space-y-12">
              {internshipHistory.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative group"
                >
                  {/* Glowing Node Point */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-6 h-6 rounded-full bg-slate-950 border-2 border-purple-500 flex items-center justify-center group-hover:scale-110 group-hover:bg-purple-500/25 transition-all">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  </div>

                  {/* Card Content */}
                  <div className={`rounded-xl p-6 border backdrop-blur-md group-hover:shadow-md transition-all duration-300 ${
                    isDarkMode
                      ? 'bg-slate-900/35 border-slate-800/80 hover:border-purple-500/30'
                      : 'bg-white border-slate-200 hover:border-purple-300'
                  }`}>
                    {/* Period Badge */}
                    <div className="flex items-center gap-1.5 text-xs font-mono text-purple-400 mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </div>

                    <h4 className={`text-lg font-sans font-bold leading-tight ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {item.title}
                    </h4>

                    <p className={`text-sm font-semibold mt-1.5 ${
                      isDarkMode ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      {item.institution}
                    </p>

                    {item.subtitle && (
                      <p className="text-xs text-slate-400 font-mono mt-0.5">{item.subtitle}</p>
                    )}

                    {/* Responsibilities list */}
                    {item.responsibilities && (
                      <div className="mt-4 space-y-2">
                        <p className={`text-xs font-mono font-bold tracking-wider uppercase ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                          Responsibilities & Learning
                        </p>
                        <ul className="space-y-2">
                          {item.responsibilities.map((resp, rIdx) => (
                            <li key={rIdx} className="flex items-start gap-2 text-sm">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                              <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>
                                {resp}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
