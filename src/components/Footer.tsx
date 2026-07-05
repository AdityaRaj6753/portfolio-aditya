import { Github, Linkedin, Mail, Code2 } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#05050a] border-t border-gray-900 py-12 relative overflow-hidden">
      {/* Subtle line decoration */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        {/* Brand Details */}
        <div className="flex items-center gap-2 group">
          <div className="p-1 rounded bg-[#0d0e22] border border-gray-800">
            <Code2 className="w-4 h-4 text-[#00f0ff]" />
          </div>
          <span className="font-display font-bold text-sm tracking-wide text-white">
            Aditya<span className="text-[#00f0ff]">Raj</span>
          </span>
          <span className="text-gray-600 text-xs font-mono ml-2">| Full-Stack & AI Developer</span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap items-center justify-center gap-6">
          <a href="#home" className="text-xs text-gray-500 hover:text-white transition-colors font-mono">
            Home
          </a>
          <a href="#about" className="text-xs text-gray-500 hover:text-white transition-colors font-mono">
            About
          </a>
          <a href="#services" className="text-xs text-gray-500 hover:text-white transition-colors font-mono">
            Services
          </a>
          <a href="#projects" className="text-xs text-gray-500 hover:text-white transition-colors font-mono">
            Projects
          </a>
          <a href="#contact" className="text-xs text-gray-500 hover:text-white transition-colors font-mono">
            Contact
          </a>
        </nav>

        {/* Social Badges */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/aditya-raj-bb2030290"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-[#00f0ff] transition-all transform hover:scale-105"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://github.com/AdityaRaj6753"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-[#ff007f] transition-all transform hover:scale-105"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="mailto:adityasrivastva789@gmail.com"
            className="text-gray-500 hover:text-[#00f0ff] transition-all transform hover:scale-105"
            aria-label="Email Aditya"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 text-center mt-8 pt-6 border-t border-gray-900/40 text-[10px] font-mono text-gray-600">
        <p>Copyright © {currentYear} Aditya Raj | All Rights Reserved.</p>
        <p className="mt-1 text-gray-700">Crafted with modern React, Tailwind CSS, & Motion.</p>
      </div>
    </footer>
  );
}
