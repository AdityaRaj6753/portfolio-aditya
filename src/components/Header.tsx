import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Code2, Github, Linkedin, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05050a]/90 backdrop-blur-md border-b border-[#00f0ff]/10 py-4 shadow-lg'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="p-1.5 rounded-lg bg-gradient-to-tr from-[#00f0ff]/20 to-[#ff007f]/20 border border-[#00f0ff]/30 group-hover:border-[#ff007f]/50 transition-all">
            <Code2 className="w-5 h-5 text-[#00f0ff] group-hover:text-[#ff007f] transition-all" />
          </div>
          <span className="font-display font-bold text-lg tracking-wide text-white">
            Aditya<span className="text-[#00f0ff] group-hover:text-[#ff007f] transition-all">Raj</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href.substring(1))}
              className="text-sm font-medium text-gray-400 hover:text-[#00f0ff] transition-colors relative group py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00f0ff] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* CTA & Socials */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://github.com/AdityaRaj6753"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-[#0c0d22] border border-gray-800 text-gray-400 hover:text-[#00f0ff] hover:border-[#00f0ff]/40 transition-all shadow-md"
            title="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/aditya-raj-bb2030290"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-[#0c0d22] border border-gray-800 text-gray-400 hover:text-[#ff007f] hover:border-[#ff007f]/40 transition-all shadow-md"
            title="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#00f0ff] border border-[#00f0ff]/30 hover:border-[#00f0ff] bg-[#00f0ff]/5 hover:bg-[#00f0ff]/10 transition-all duration-300 flex items-center gap-1.5"
            title="View Resume PDF"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
          </a>
          <a
            href="#contact"
            onClick={(e) => handleSmoothScroll(e, 'contact')}
            className="relative px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-white border border-[#ff007f]/40 bg-gradient-to-r from-[#ff007f]/10 to-transparent hover:from-[#ff007f]/20 hover:to-[#00f0ff]/20 hover:border-[#00f0ff]/60 transition-all duration-300 flex items-center gap-1.5 group"
          >
            Hire Me
            <ArrowUpRight className="w-3.5 h-3.5 text-[#ff007f] group-hover:text-[#00f0ff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-400 hover:text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6 text-[#ff007f]" /> : <Menu className="w-6 h-6 text-[#00f0ff]" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#05050a]/95 border-b border-[#00f0ff]/10 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    setIsOpen(false);
                    handleSmoothScroll(e, link.href.substring(1));
                  }}
                  className="text-lg font-semibold text-gray-300 hover:text-[#00f0ff] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              
              {/* Mobile Socials & Actions Row */}
              <div className="flex gap-3 pt-2">
                <a
                  href="https://github.com/AdityaRaj6753"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#0c0d22] border border-gray-800 text-gray-400 hover:text-[#00f0ff] flex-1 flex justify-center transition-all"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/aditya-raj-bb2030290"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#0c0d22] border border-gray-800 text-gray-400 hover:text-[#ff007f] flex-1 flex justify-center transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#00f0ff]/5 border border-[#00f0ff]/20 text-[#00f0ff] flex-1 flex justify-center items-center gap-1.5 transition-all text-xs font-semibold"
                >
                  <FileText className="w-4 h-4" />
                  Resume
                </a>
              </div>

              <a
                href="#contact"
                onClick={(e) => {
                  setIsOpen(false);
                  handleSmoothScroll(e, 'contact');
                }}
                className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-[#00f0ff]/20 to-[#ff007f]/20 border border-[#00f0ff]/40 text-sm font-semibold hover:border-[#ff007f]/60 transition-all text-white flex items-center justify-center gap-1.5"
              >
                Hire Me
                <ArrowUpRight className="w-4 h-4 text-[#00f0ff]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
