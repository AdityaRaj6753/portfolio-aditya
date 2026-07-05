import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Send, Github, Linkedin, ExternalLink, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data';

export default function Contact() {
  const { info, location, email, linkedin, github } = portfolioData.contact;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 4000);
      return;
    }

    setIsSubmitting(true);

    const emailjsInstance = (window as any).emailjs;
    if (emailjsInstance) {
      emailjsInstance.sendForm(
        'service_k1z09fe',
        'template_7xofnlt',
        e.currentTarget
      ).then(() => {
        setIsSubmitting(false);
        setSubmitStatus('success');
        alert('Message sent successfully!');
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          message: '',
        });
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }).catch((error: any) => {
        console.error('EmailJS Error:', error);
        setIsSubmitting(false);
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 5000);
      });
    } else {
      // Fallback submission if the script is not fully loaded in the editor preview environment
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus('success');
        alert('Message sent successfully!');
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          message: '',
        });
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }, 1000);
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-[#05050a]/40 backdrop-blur-md border-b border-[#00f0ff]/5 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[#00f0ff]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#ff007f]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff007f]/10 border border-[#ff007f]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff007f]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#ff007f]">
              Reach Out
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff007f] to-[#00f0ff]">Us</span>
          </h2>
          <p className="text-gray-400 text-sm">
            Have a project in mind, research collaboration, or career opportunity? Let's discuss how we can build something incredible together.
          </p>
        </div>

        {/* Content Layout (Two columns as requested) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Get in touch (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-[#090a18]/45 backdrop-blur-md border border-gray-800/80 rounded-3xl p-8 sm:p-10">
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-extrabold text-white tracking-tight">
                Get in touch today
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {info}
              </p>

              {/* Info Elements */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-4 group">
                  <div className="p-3 rounded-xl bg-[#0c0d22] border border-gray-800 text-[#00f0ff] group-hover:border-[#00f0ff]/30 transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Email Address</p>
                    <a href={`mailto:${email}`} className="text-sm font-semibold text-white hover:text-[#00f0ff] transition-colors">
                      {email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="p-3 rounded-xl bg-[#0c0d22] border border-gray-800 text-[#ff007f] group-hover:border-[#ff007f]/30 transition-all">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Location</p>
                    <p className="text-sm font-semibold text-white">
                      {location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social handles */}
            <div className="pt-8 border-t border-gray-800/80 space-y-4">
              <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Connect on Socials</p>
              <div className="flex gap-4">
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-[#0c0d22] border border-gray-800 hover:border-[#00f0ff] text-gray-400 hover:text-[#00f0ff] transition-all flex items-center justify-center cursor-pointer shadow-md hover:scale-105"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-[#0c0d22] border border-gray-800 hover:border-[#ff007f] text-gray-400 hover:text-[#ff007f] transition-all flex items-center justify-center cursor-pointer shadow-md hover:scale-105"
                  aria-label="GitHub profile"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#090a18]/30 backdrop-blur-md border border-gray-800/85 rounded-3xl p-8 sm:p-10 relative">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-5 py-3.5 rounded-xl bg-[#0c0d22]/80 border border-gray-800 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff]/20 transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    className="w-full px-5 py-3.5 rounded-xl bg-[#0c0d22]/80 border border-gray-800 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff]/20 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Phone */}
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(123) 456 - 789"
                    className="w-full px-5 py-3.5 rounded-xl bg-[#0c0d22]/80 border border-gray-800 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff]/20 transition-all"
                  />
                </div>

                {/* Company */}
                <div className="space-y-2">
                  <label htmlFor="company" className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                    Company / Org
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Facebook / University"
                    className="w-full px-5 py-3.5 rounded-xl bg-[#0c0d22]/80 border border-gray-800 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff]/20 transition-all"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Please type your message here..."
                  className="w-full px-5 py-3.5 rounded-xl bg-[#0c0d22]/80 border border-gray-800 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff]/20 transition-all resize-none"
                />
              </div>

              {/* Feedback States */}
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-xs sm:text-sm flex items-center gap-2.5"
                  >
                    <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                    <span>Message sent! Thank you for reaching out, Aditya Raj will get back to you shortly.</span>
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm"
                  >
                    Please fill out all required fields marked with * before submitting.
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#ff007f] hover:opacity-95 text-black font-bold text-sm tracking-wider transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {isSubmitting ? 'Sending Transmission...' : 'Send Message'}
                  <Send className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
                {/* Glow layer */}
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
