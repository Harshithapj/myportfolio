import { motion } from 'motion/react';
import { ArrowUp, Mail, Linkedin, Github } from 'lucide-react';
import { personalInfo } from '../data';

interface FooterProps {
  isDarkMode: boolean;
  scrollToSection: (id: string) => void;
}

export default function Footer({ isDarkMode, scrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="main-footer"
      className={`relative border-t mt-12 transition-colors duration-300 ${
        isDarkMode
          ? 'bg-slate-950 border-slate-900 text-slate-400'
          : 'bg-white border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo / Brand sign-off */}
          <div className="text-center md:text-left">
            <h4 className={`text-sm font-mono font-bold tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              HARSHITHA<span className="text-cyan-400">.PJ</span>
            </h4>
            <p className="text-xs text-slate-500 mt-1">AI & ML Enthusiast | MCA Student</p>
          </div>

          {/* Copyright Narrative */}
          <div className="text-center text-xs space-y-1">
            <p>© {currentYear} Harshitha P J. All rights reserved.</p>
            <p className="text-slate-500">
              Built with ❤️ using <span className="text-cyan-400 font-semibold">React</span> +{' '}
              <span className="text-blue-500 font-semibold">Tailwind CSS</span>
            </p>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-4">
            {/* Social Anchors */}
            <div className="flex items-center gap-2">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  isDarkMode
                    ? 'border-slate-900 hover:border-cyan-400 text-slate-500 hover:text-cyan-400 bg-slate-950/40'
                    : 'border-slate-100 hover:border-blue-500 text-slate-400 hover:text-blue-500 bg-slate-50'
                }`}
                title="LinkedIn"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  isDarkMode
                    ? 'border-slate-900 hover:border-cyan-400 text-slate-500 hover:text-cyan-400 bg-slate-950/40'
                    : 'border-slate-100 hover:border-blue-500 text-slate-400 hover:text-blue-500 bg-slate-50'
                }`}
                title="Email"
              >
                <Mail className="w-4.5 h-4.5" />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  isDarkMode
                    ? 'border-slate-900 hover:border-cyan-400 text-slate-500 hover:text-cyan-400 bg-slate-950/40'
                    : 'border-slate-100 hover:border-blue-500 text-slate-400 hover:text-blue-500 bg-slate-50'
                }`}
                title="GitHub"
              >
                <Github className="w-4.5 h-4.5" />
              </a>
            </div>

            {/* Back to top button */}
            <button
              onClick={() => scrollToSection('home')}
              className={`p-2.5 rounded-lg border cursor-pointer hover:scale-105 transition-all ${
                isDarkMode
                  ? 'border-slate-850 hover:border-cyan-400 bg-slate-900 text-cyan-400'
                  : 'border-slate-200 hover:border-blue-500 bg-slate-100 text-blue-600'
              }`}
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
