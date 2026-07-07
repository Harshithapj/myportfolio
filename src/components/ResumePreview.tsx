import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Linkedin, Printer, X, Download, Award, Sparkles } from 'lucide-react';
import { personalInfo, educationHistory, internshipHistory, skillCategories, projectsList } from '../data';

interface ResumePreviewProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
}

export default function ResumePreview({ isOpen, onClose, isDarkMode }: ResumePreviewProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm overflow-y-auto">
      {/* Outer Click Dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className={`relative w-full max-w-4xl rounded-2xl border shadow-2xl overflow-hidden z-10 flex flex-col h-[90vh] print:h-auto print:absolute print:inset-0 print:border-none print:shadow-none ${
          isDarkMode
            ? 'bg-slate-900 border-slate-800'
            : 'bg-slate-50 border-slate-200'
        }`}
      >
        {/* Floating Top Control Rail (Hidden on Print) */}
        <div className="px-6 py-4 border-b border-slate-800/40 bg-slate-950/40 flex items-center justify-between flex-shrink-0 print:hidden">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">Digital Resume Console</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CV Paper Area (Scrollable inside popup, single column fit for print) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 md:p-10 bg-white text-slate-900 font-sans print:p-0 print:overflow-visible">
          
          {/* Printable Layout Wrapper */}
          <div className="max-w-3xl mx-auto space-y-8 print:space-y-6">
            
            {/* CV Header */}
            <div className="text-center border-b border-slate-200 pb-6 print:pb-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 uppercase">
                {personalInfo.name}
              </h1>
              <p className="text-xs font-mono font-bold text-cyan-600 mt-1 uppercase tracking-widest">
                AI & ML Enthusiast | MCA Student | Java & Python Developer
              </p>

              {/* Contact Icons Grid */}
              <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 mt-4 text-xs text-slate-500 font-mono">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-cyan-500" />
                  {personalInfo.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-cyan-500" />
                  {personalInfo.phone}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                  {personalInfo.location}
                </span>
                <span className="flex items-center gap-1">
                  <Linkedin className="w-3.5 h-3.5 text-cyan-500" />
                  linkedin.com/in/harshithapj
                </span>
              </div>
            </div>

            {/* Profile Intro / Objective */}
            <div className="space-y-2">
              <h3 className="text-sm font-mono font-extrabold tracking-wider uppercase text-cyan-600 border-b border-slate-100 pb-1 flex items-center gap-2">
                Professional Statement
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                I am currently a postgraduate student pursuing my Master of Computer Applications, deeply passionate about building intelligent machine learning engines and robust backend applications. Equipped with certified skills in core Java, advanced networks, and prediction systems, I am eager to apply my academic foundation to production development.
              </p>
            </div>

            {/* Education Block */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono font-extrabold tracking-wider uppercase text-cyan-600 border-b border-slate-100 pb-1 flex items-center gap-2">
                Education
              </h3>
              <div className="space-y-4">
                {educationHistory.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-start text-sm">
                    <div>
                      <h4 className="font-bold text-slate-800">{edu.title}</h4>
                      <p className="text-slate-500 text-xs mt-0.5">{edu.institution}</p>
                      {edu.description && <p className="text-slate-500 text-xs mt-1 italic">{edu.description}</p>}
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="font-mono text-xs text-slate-400">{edu.period}</span>
                      {edu.grade && <p className="text-cyan-600 font-mono text-xs font-bold mt-1">{edu.grade}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Internships Block */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono font-extrabold tracking-wider uppercase text-cyan-600 border-b border-slate-100 pb-1 flex items-center gap-2">
                Professional Internships
              </h3>
              <div className="space-y-4">
                {internshipHistory.map((intern) => (
                  <div key={intern.id} className="space-y-1.5">
                    <div className="flex justify-between items-start text-sm">
                      <div>
                        <h4 className="font-bold text-slate-800">{intern.title}</h4>
                        <p className="text-slate-500 text-xs mt-0.5">{intern.institution}</p>
                      </div>
                      <span className="font-mono text-xs text-slate-400 flex-shrink-0">{intern.period}</span>
                    </div>
                    {intern.responsibilities && (
                      <ul className="list-disc pl-5 space-y-0.5 text-xs text-slate-500 leading-relaxed">
                        {intern.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx}>{resp}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Key Projects Block */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono font-extrabold tracking-wider uppercase text-cyan-600 border-b border-slate-100 pb-1 flex items-center gap-2">
                Core Academic Projects
              </h3>
              <div className="space-y-4">
                {projectsList.map((proj) => (
                  <div key={proj.id} className="text-sm space-y-1">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-slate-800">{proj.title}</h4>
                      <span className="font-mono text-[10px] text-slate-400 uppercase bg-slate-100 px-1.5 py-0.5 rounded">
                        {proj.techStack.slice(0, 3).join(', ')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills & Accents Block */}
            <div className="space-y-3">
              <h3 className="text-sm font-mono font-extrabold tracking-wider uppercase text-cyan-600 border-b border-slate-100 pb-1 flex items-center gap-2">
                Core Competencies
              </h3>
              <div className="grid grid-cols-2 gap-4 text-xs text-slate-600">
                {skillCategories.slice(0, 4).map((cat) => (
                  <div key={cat.category}>
                    <h5 className="font-bold text-slate-700 font-mono text-[10px] uppercase tracking-wider mb-1.5">
                      {cat.category}
                    </h5>
                    <p className="leading-relaxed">
                      {cat.skills.map((s) => s.name).join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}
