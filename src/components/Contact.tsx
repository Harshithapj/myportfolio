import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Linkedin, Copy, CheckCircle2, AlertCircle, Send, MessageSquare } from 'lucide-react';
import { personalInfo } from '../data';

interface ContactProps {
  isDarkMode: boolean;
}

export default function Contact({ isDarkMode }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('error');
      setErrorMessage('Please fill in all mandatory fields.');
      return;
    }

    setFormStatus('submitting');
    
    // Simulate API Post request
    setTimeout(() => {
      try {
        // Log locally to simulate active persistent database
        const submissions = JSON.parse(localStorage.getItem('portfolio_contacts') || '[]');
        submissions.push({ ...formData, timestamp: new Date().toISOString() });
        localStorage.setItem('portfolio_contacts', JSON.stringify(submissions));
        
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } catch (err) {
        setFormStatus('error');
        setErrorMessage('Failed to submit form. Please check cache or local storage.');
      }
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />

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
            Start a conversation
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
            Get In Touch
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Form and Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className={`p-6 rounded-2xl border backdrop-blur-md ${
              isDarkMode
                ? 'bg-slate-900/40 border-slate-800/80 shadow-2xl'
                : 'bg-white border-slate-200 shadow-xl'
            }`}>
              <h3 className={`text-xl font-sans font-bold mb-4 flex items-center gap-2 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                <MessageSquare className="w-5 h-5 text-cyan-400" />
                Contact Specifications
              </h3>
              <p className={`text-sm leading-relaxed mb-6 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                Feel free to reach out to me for internship opportunities, project collaborations, software inquiries, or simply to chat about emerging tech. I am always open to connecting!
              </p>

              {/* Direct Info list with Copy Buttons */}
              <div className="space-y-4">
                
                {/* Email Item */}
                <div className={`p-4 rounded-xl border flex items-center justify-between group ${
                  isDarkMode ? 'bg-slate-950/40 border-slate-900' : 'bg-slate-50 border-slate-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-slate-900 text-cyan-400' : 'bg-white text-blue-500 shadow-sm'}`}>
                      <Mail className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-slate-400">Email Address</p>
                      <p className={`text-sm font-semibold truncate max-w-[180px] sm:max-w-none ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                        {personalInfo.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(personalInfo.email, 'email')}
                    className={`p-2 rounded-lg border cursor-pointer transition-all ${
                      copiedField === 'email'
                        ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5'
                        : isDarkMode
                        ? 'border-slate-800 text-slate-500 hover:text-white hover:bg-slate-900'
                        : 'border-slate-200 text-slate-400 hover:text-slate-800 hover:bg-slate-100'
                    }`}
                    title="Copy email to clipboard"
                  >
                    {copiedField === 'email' ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Item */}
                <div className={`p-4 rounded-xl border flex items-center justify-between group ${
                  isDarkMode ? 'bg-slate-950/40 border-slate-900' : 'bg-slate-50 border-slate-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-slate-900 text-cyan-400' : 'bg-white text-blue-500 shadow-sm'}`}>
                      <Phone className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-slate-400">Phone Contact</p>
                      <p className={`text-sm font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                        {personalInfo.phone}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(personalInfo.phone, 'phone')}
                    className={`p-2 rounded-lg border cursor-pointer transition-all ${
                      copiedField === 'phone'
                        ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5'
                        : isDarkMode
                        ? 'border-slate-800 text-slate-500 hover:text-white hover:bg-slate-900'
                        : 'border-slate-200 text-slate-400 hover:text-slate-800 hover:bg-slate-100'
                    }`}
                    title="Copy phone to clipboard"
                  >
                    {copiedField === 'phone' ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location Item */}
                <div className={`p-4 rounded-xl border flex items-center justify-between group ${
                  isDarkMode ? 'bg-slate-950/40 border-slate-900' : 'bg-slate-50 border-slate-100'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-slate-900 text-cyan-400' : 'bg-white text-blue-500 shadow-sm'}`}>
                      <MapPin className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-slate-400">Current Location</p>
                      <p className={`text-sm font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                        {personalInfo.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* LinkedIn Item */}
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all group ${
                    isDarkMode
                      ? 'bg-slate-950/40 border-slate-900 hover:border-cyan-400/20'
                      : 'bg-slate-50 border-slate-100 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg transition-transform group-hover:scale-105 ${isDarkMode ? 'bg-slate-900 text-cyan-400' : 'bg-white text-blue-500 shadow-sm'}`}>
                      <Linkedin className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-slate-400">Professional LinkedIn</p>
                      <p className={`text-sm font-semibold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                        linkedin.com/in/harshithapj
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-cyan-400 group-hover:translate-x-0.5 transition-transform">→</span>
                </a>

              </div>
            </div>
          </motion.div>

          {/* Right Column: Functional Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className={`p-6 sm:p-8 rounded-2xl border backdrop-blur-md ${
              isDarkMode
                ? 'bg-slate-900/40 border-slate-800/80 shadow-2xl'
                : 'bg-white border-slate-200 shadow-xl'
            }`}>
              <h3 className={`text-xl font-sans font-bold mb-6 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-name" className={`text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      required
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-sans transition-all outline-none ${
                        isDarkMode
                          ? 'bg-slate-950/65 border-slate-800 focus:border-cyan-400 text-white'
                          : 'bg-slate-50 border-slate-200 focus:border-blue-500 text-slate-900'
                      }`}
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="form-email" className={`text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. contact@company.com"
                      required
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-sans transition-all outline-none ${
                        isDarkMode
                          ? 'bg-slate-950/65 border-slate-800 focus:border-cyan-400 text-white'
                          : 'bg-slate-50 border-slate-200 focus:border-blue-500 text-slate-900'
                      }`}
                    />
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label htmlFor="form-subject" className={`text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Subject
                  </label>
                  <input
                    id="form-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Collaboration Opportunity"
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-sans transition-all outline-none ${
                      isDarkMode
                        ? 'bg-slate-950/65 border-slate-800 focus:border-cyan-400 text-white'
                        : 'bg-slate-50 border-slate-200 focus:border-blue-500 text-slate-900'
                    }`}
                  />
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label htmlFor="form-message" className={`text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="form-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Type your message details here..."
                    required
                    rows={5}
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-sans transition-all outline-none resize-none ${
                      isDarkMode
                        ? 'bg-slate-950/65 border-slate-800 focus:border-cyan-400 text-white'
                        : 'bg-slate-50 border-slate-200 focus:border-blue-500 text-slate-900'
                    }`}
                  />
                </div>

                {/* Status Banners */}
                <AnimatePresence mode="wait">
                  {formStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 text-emerald-400 text-xs flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Message Submitted Safely!</p>
                        <p className="mt-0.5 opacity-90">Thank you for writing. Your query has been captured in local sandbox storage, and simulated receipt has been logged.</p>
                      </div>
                    </motion.div>
                  )}

                  {formStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl border border-red-500/30 bg-red-500/5 text-red-400 text-xs flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Validation Error</p>
                        <p className="mt-0.5 opacity-90">{errorMessage}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  id="contact-form-submit"
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className={`w-full py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 hover:scale-101 cursor-pointer transition-all flex items-center justify-center gap-2 ${
                    formStatus === 'submitting' ? 'opacity-85 pointer-events-none' : ''
                  }`}
                >
                  <Send className="w-4 h-4 animate-bounce" />
                  {formStatus === 'submitting' ? 'Transmitting Message...' : 'Transmit Message'}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
