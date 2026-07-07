import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Download, Mail, Linkedin, Github } from 'lucide-react';
import { personalInfo } from '../data';

interface HeroProps {
  scrollToSection: (id: string) => void;
  openResume: () => void;
  isDarkMode: boolean;
}

export default function Hero({ scrollToSection, openResume, isDarkMode }: HeroProps) {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'AI & ML Enthusiast',
    'MCA Student',
    'Java Developer',
    'Python Programmer',
  ];

  // Custom typing loop
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at full text
      typingSpeed = 2000;
      setIsDeleting(true);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      typingSpeed = 500;
    }

    const timer = setTimeout(() => {
      setTypedText(
        isDeleting
          ? currentRole.substring(0, charIndex - 1)
          : currentRole.substring(0, charIndex + 1)
      );
      setCharIndex((prev) => (isDeleting ? prev - 1 : prev + 1));
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Dynamic ambient lighting circles */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-purple-600/10 blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/3 w-60 h-60 rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Subtle Greeting Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-950/25 backdrop-blur-sm text-cyan-400 text-xs font-mono mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          Welcome to my digital space
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className={`text-5xl sm:text-7xl lg:text-8xl font-sans font-black tracking-tight mb-4 ${
            isDarkMode
              ? 'text-white'
              : 'text-slate-900'
          }`}
        >
          <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent dark:block hidden">
            {personalInfo.name}
          </span>
          <span className="dark:hidden block bg-gradient-to-r from-slate-950 via-slate-800 to-slate-700 bg-clip-text text-transparent">
            {personalInfo.name}
          </span>
        </motion.h1>

        {/* Dynamic Typing Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="h-10 sm:h-12 flex items-center justify-center mb-6"
        >
          <span className="text-xl sm:text-2xl font-mono font-medium text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
            {typedText}
          </span>
          <span className="w-[3px] h-6 sm:h-7 bg-cyan-400 ml-1 animate-ping" />
        </motion.div>

        {/* Brief Intro */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className={`max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-10 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          {personalInfo.shortIntro}
        </motion.p>

        {/* Buttons Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <button
            onClick={() => scrollToSection('projects')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 hover:scale-102 transition-all cursor-pointer flex items-center justify-center gap-2 group"
          >
            View Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={openResume}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm border border-slate-700 hover:border-cyan-400 text-slate-300 hover:text-white bg-slate-950/40 backdrop-blur-sm hover:bg-cyan-950/10 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            Digital Resume
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className={`w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm transition-all cursor-pointer ${
              isDarkMode
                ? 'bg-slate-900 hover:bg-slate-850 text-white border border-slate-800 hover:border-slate-700'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200'
            }`}
          >
            Contact Me
          </button>
        </motion.div>

        {/* Floating social connection links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="flex justify-center items-center gap-6"
        >
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full border transition-all hover:scale-110 cursor-pointer ${
              isDarkMode
                ? 'border-slate-800 hover:border-cyan-400 bg-slate-950 text-slate-400 hover:text-cyan-400 shadow-md shadow-cyan-950/20'
                : 'border-slate-200 hover:border-blue-500 bg-white text-slate-600 hover:text-blue-500 shadow-sm'
            }`}
            title="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className={`p-3 rounded-full border transition-all hover:scale-110 cursor-pointer ${
              isDarkMode
                ? 'border-slate-800 hover:border-cyan-400 bg-slate-950 text-slate-400 hover:text-cyan-400 shadow-md shadow-cyan-950/20'
                : 'border-slate-200 hover:border-blue-500 bg-white text-slate-600 hover:text-blue-500 shadow-sm'
            }`}
            title="Send Email"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full border transition-all hover:scale-110 cursor-pointer ${
              isDarkMode
                ? 'border-slate-800 hover:border-cyan-400 bg-slate-950 text-slate-400 hover:text-cyan-400 shadow-md shadow-cyan-950/20'
                : 'border-slate-200 hover:border-blue-500 bg-white text-slate-600 hover:text-blue-500 shadow-sm'
            }`}
            title="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
        </motion.div>
      </div>

      {/* Hero Bottom Fade */}
      <div className={`absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t pointer-events-none ${
        isDarkMode ? 'from-slate-950 to-transparent' : 'from-slate-50 to-transparent'
      }`} />
    </section>
  );
}
