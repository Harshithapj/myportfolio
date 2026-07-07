import { motion } from 'motion/react';
import { Award, GraduationCap, MapPin, Code2, Cpu } from 'lucide-react';
import { personalInfo } from '../data';

interface AboutProps {
  isDarkMode: boolean;
}

export default function About({ isDarkMode }: AboutProps) {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/3 right-10 w-72 h-72 rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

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
            Get to know me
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
            About Me
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Dev Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className={`relative group max-w-sm w-full rounded-2xl p-6 border backdrop-blur-md transition-all duration-300 ${
              isDarkMode
                ? 'bg-slate-900/45 border-slate-800/80 shadow-2xl shadow-cyan-950/10 hover:border-slate-700/80'
                : 'bg-white/60 border-slate-200 shadow-xl shadow-slate-100'
            }`}>
              {/* Outer decorative gradient border */}
              <div className="absolute -inset-[1px] bg-gradient-to-br from-cyan-400/20 via-transparent to-purple-600/30 rounded-2xl -z-10 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Card Header Profile Mockup */}
              <div className="relative mb-6 rounded-xl overflow-hidden aspect-square bg-slate-950 flex items-center justify-center border border-slate-800/50">
                {/* Tech abstract design inside avatar panel */}
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/30 via-slate-950 to-purple-900/20 z-0" />
                <div className="relative z-10 flex flex-col items-center gap-4 text-center p-4">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-600 p-[3px] shadow-lg shadow-cyan-500/25">
                      <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center font-bold text-3xl text-cyan-400">
                        HP
                      </div>
                    </div>
                    {/* Glowing status indicator */}
                    <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-950 animate-pulse" title="Active Developer" />
                  </div>
                  <div>
                    <h3 className="text-xl font-sans font-bold text-white tracking-wide">{personalInfo.name}</h3>
                    <p className="text-xs font-mono text-slate-400 mt-1">MCA Graduate & Developer</p>
                  </div>
                </div>

                {/* Micro tech grid overlay */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#22d3ee_1px,transparent_1px)] [background-size:16px_16px]" />
              </div>

              {/* Developer quick specs */}
              <div className="space-y-3.5">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>MCA Candidate</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>BCA CGPA: 8.72 / 10</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Terminal Mockup Card */}
            <div className={`rounded-xl border shadow-lg overflow-hidden backdrop-blur-md ${
              isDarkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-900 border-slate-700 text-white'
            }`}>
              {/* Window Controls */}
              <div className="px-4 py-3 border-b border-slate-800/80 bg-slate-900/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/85" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/85" />
                  <div className="w-3 h-3 rounded-full bg-green-500/85" />
                </div>
                <span className="text-xs font-mono text-slate-400">harshitha_profile.json</span>
                <div className="w-12" /> {/* spacing element */}
              </div>

              {/* Terminal Code Content */}
              <div className="p-6 font-mono text-xs sm:text-sm space-y-4 leading-relaxed overflow-x-auto text-cyan-400">
                <p>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-blue-400">developer</span>{' '}
                  <span className="text-slate-300">=</span>{' '}
                  <span className="text-slate-300">{'{'}</span>
                </p>
                <div className="pl-6 space-y-1.5 text-slate-300">
                  <p>
                    <span className="text-amber-400">name</span>: <span className="text-emerald-400">"Harshitha P J"</span>,
                  </p>
                  <p>
                    <span className="text-amber-400">currentDegree</span>: <span className="text-emerald-400">"MCA"</span>,
                  </p>
                  <p>
                    <span className="text-amber-400">institute</span>: <span className="text-emerald-400">"KGISL Institute of Information Management"</span>,
                  </p>
                  <p>
                    <span className="text-amber-400">previousDegree</span>: <span className="text-emerald-400">"BCA"</span>,
                  </p>
                  <p>
                    <span className="text-amber-400">bcaCgpa</span>: <span className="text-cyan-400">8.72</span>,
                  </p>
                  <p>
                    <span className="text-amber-400">collegeBca</span>: <span className="text-emerald-400">"Jnana Jyothi Degree College"</span>,
                  </p>
                  <p>
                    <span className="text-amber-400">passions</span>: [<span className="text-emerald-400">"Artificial Intelligence"</span>, <span className="text-emerald-400">"Machine Learning"</span>, <span className="text-emerald-400">"Software Engineering"</span>]
                  </p>
                </div>
                <p className="text-slate-300">{'};'}</p>
              </div>
            </div>

            {/* Structured Passages */}
            <div className="space-y-4">
              <h3 className={`text-xl font-sans font-bold flex items-center gap-2 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                <Cpu className="w-5 h-5 text-cyan-400" />
                Profile Summary & Path
              </h3>

              <div className={`space-y-4 text-sm sm:text-base leading-relaxed ${
                isDarkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                {personalInfo.aboutText.map((paragraph, index) => (
                  <p key={index} className="pl-3 border-l-2 border-cyan-400/45">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
