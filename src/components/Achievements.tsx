import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { FolderCode, Briefcase, Laptop, GraduationCap, Award } from 'lucide-react';
import { statItems } from '../data';

interface AchievementsProps {
  isDarkMode: boolean;
}

const iconMap: Record<string, any> = {
  FolderCode: FolderCode,
  Briefcase: Briefcase,
  Laptop: Laptop,
  GraduationCap: GraduationCap,
  Award: Award,
};

// Custom animated counter sub-component
function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 1500; // 1.5 seconds

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Handle floating point specifically (like CGPA 8.72)
      if (value % 1 !== 0) {
        setCount(parseFloat((progress * value).toFixed(2)));
      } else {
        setCount(Math.floor(progress * value));
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, isInView]);

  return (
    <span ref={ref} className="text-4xl sm:text-5xl font-mono font-black tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
      {count}
      {suffix && <span className="text-cyan-400 text-3xl font-bold ml-0.5">{suffix}</span>}
    </span>
  );
}

export default function Achievements({ isDarkMode }: AchievementsProps) {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      {/* Visual neon light bars */}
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
            Metrics of dedication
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
            Professional Stats & Milestones
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {statItems.map((stat, idx) => {
            const IconComponent = iconMap[stat.iconName] || Award;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`p-6 rounded-2xl border backdrop-blur-md text-center flex flex-col items-center justify-between transition-all duration-300 hover:scale-[1.03] ${
                  isDarkMode
                    ? 'bg-slate-900/35 border-slate-800/80 hover:border-cyan-400/20 hover:shadow-lg hover:shadow-cyan-950/10'
                    : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-md'
                }`}
              >
                {/* Stats Icon */}
                <div className={`p-3 rounded-xl mb-4 ${
                  isDarkMode ? 'bg-slate-950 text-cyan-400' : 'bg-slate-100 text-blue-600'
                }`}>
                  <IconComponent className="w-5 h-5" />
                </div>

                {/* Animated counter value */}
                <div className="mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>

                {/* Counter label & info */}
                <div>
                  <h4 className={`text-sm font-sans font-bold leading-tight ${
                    isDarkMode ? 'text-slate-200' : 'text-slate-800'
                  }`}>
                    {stat.label}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 font-mono">{stat.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
