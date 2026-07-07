import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Component Imports
import ParticleBackground from './components/ParticleBackground';
import AnimatedCursor from './components/AnimatedCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import EducationExperience from './components/EducationExperience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import ResumePreview from './components/ResumePreview';
import Footer from './components/Footer';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('portfolio_theme');
    return saved ? saved === 'dark' : true; // Default to dark mode as requested
  });
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isPageLoaded, setIsPageLoaded] = useState<boolean>(false);

  // Synchronize theme with body classes
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }, [isDarkMode]);

  // Handle page entry loader effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPageLoaded(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Monitor viewport intersections to track scrolling sections
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'education', 'projects', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // trigger near center of screen
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isPageLoaded]);

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div
      className={`min-h-screen relative font-sans transition-colors duration-500 overflow-x-hidden ${
        isDarkMode ? 'bg-slate-950 text-slate-100 dark' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Intro Loading Screen Overlay */}
      <AnimatePresence>
        {!isPageLoaded && (
          <motion.div
            id="initial-preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center gap-4"
          >
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-2 border-cyan-400/25 border-t-cyan-400 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold text-cyan-400">
                HP
              </div>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="font-mono text-xs text-slate-400 tracking-widest uppercase animate-pulse"
            >
              Compiling Environment...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Particle Background Layer */}
      <ParticleBackground isDarkMode={isDarkMode} />

      {/* Beautiful Interactive Cursor followers */}
      <AnimatedCursor />

      {/* Header Sticky Navigation */}
      <Navbar
        activeSection={activeSection}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        scrollToSection={scrollToSection}
        openResume={() => setIsResumeOpen(true)}
      />

      {/* Main Sections Stack */}
      <main className="relative">
        
        {/* 1. Hero Section */}
        <Hero
          scrollToSection={scrollToSection}
          openResume={() => setIsResumeOpen(true)}
          isDarkMode={isDarkMode}
        />

        {/* Separator spacer with blur backdrop */}
        <div className={`h-[1px] max-w-7xl mx-auto opacity-10 ${isDarkMode ? 'bg-slate-500' : 'bg-slate-900'}`} />

        {/* 2. About Me Panel */}
        <About isDarkMode={isDarkMode} />

        <div className={`h-[1px] max-w-7xl mx-auto opacity-10 ${isDarkMode ? 'bg-slate-500' : 'bg-slate-900'}`} />

        {/* 3. Skill Matrices */}
        <Skills isDarkMode={isDarkMode} />

        <div className={`h-[1px] max-w-7xl mx-auto opacity-10 ${isDarkMode ? 'bg-slate-500' : 'bg-slate-900'}`} />

        {/* 4. Dual Journey Timeline */}
        <EducationExperience isDarkMode={isDarkMode} />

        <div className={`h-[1px] max-w-7xl mx-auto opacity-10 ${isDarkMode ? 'bg-slate-500' : 'bg-slate-900'}`} />

        {/* 5. Project Grid Galleries */}
        <Projects isDarkMode={isDarkMode} />

        {/* 6. Dynamic Numerical Achievements */}
        <Achievements isDarkMode={isDarkMode} />

        <div className={`h-[1px] max-w-7xl mx-auto opacity-10 ${isDarkMode ? 'bg-slate-500' : 'bg-slate-900'}`} />

        {/* 7. Client Contact Terminals */}
        <Contact isDarkMode={isDarkMode} />

      </main>

      {/* Footer Branding Area */}
      <Footer isDarkMode={isDarkMode} scrollToSection={scrollToSection} />

      {/* Digital Resume Print Layout Panel */}
      <AnimatePresence>
        {isResumeOpen && (
          <ResumePreview
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
            isDarkMode={isDarkMode}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
