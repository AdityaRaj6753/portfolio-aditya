import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  Code2,
  Cpu,
  Database,
  Terminal,
  Brain,
  QrCode,
  BookOpen,
  Calendar,
  X,
  ChevronRight,
  Sparkles,
  Info,
  Award,
  CloudSun,
} from 'lucide-react';
import { portfolioData } from '../data';
import { Project } from '../types';

export default function Projects() {
  const projectsList = portfolioData.projects;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const getProjectIcon = (id: string) => {
    switch (id) {
      case 'smart-canteen':
        return <QrCode className="w-6 h-6 text-[#ff007f]" />;
      case 'college-bookstore':
        return <BookOpen className="w-6 h-6 text-[#00f0ff]" />;
      case 'real-time-weather':
        return <CloudSun className="w-6 h-6 text-[#ff007f]" />;
      case 'campus-to-career':
        return <Award className="w-6 h-6 text-[#00f0ff]" />;
      case 'event-management':
        return <Calendar className="w-6 h-6 text-[#ff007f]" />;
      default:
        return <Code2 className="w-6 h-6 text-[#00f0ff]" />;
    }
  };

  // Custom visual components for each project card to simulate a premium live screenshot/mockup
  const renderProjectMockup = (id: string) => {
    switch (id) {
      case 'smart-canteen':
        return (
          <div className="relative w-full h-48 bg-gradient-to-b from-[#0e0a1b] to-[#04050d] rounded-t-2xl border-b border-gray-800/80 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#ff007f15_1px,transparent_1px)] bg-[size:10px_10px]" />
            <div className="flex flex-col items-center gap-2 p-4 bg-black/60 border border-gray-800/80 rounded-xl z-10 neon-glow-pink">
              <QrCode className="w-14 h-14 text-[#ff007f] animate-pulse" />
              <span className="font-mono text-[8px] text-[#ff007f] tracking-widest">ORDER TOKEN #8904</span>
            </div>
            <div className="absolute top-4 right-4 font-mono text-[9px] text-green-400 bg-black/40 px-2 py-0.5 rounded-md">
              Secure QR Real-time
            </div>
            <div className="absolute bottom-4 left-4 font-mono text-[9px] text-gray-500">
              MySQL / Express Connection
            </div>
          </div>
        );
      case 'college-bookstore':
        return (
          <div className="relative w-full h-48 bg-gradient-to-b from-[#080c16] to-[#04050d] rounded-t-2xl border-b border-gray-800/80 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:12px_12px]" />
            <div className="flex items-center gap-3 bg-[#0d0f22]/90 p-4 border border-gray-800/80 rounded-xl w-3/4 shadow-lg">
              <BookOpen className="w-8 h-8 text-[#00f0ff]" />
              <div className="flex-1 space-y-1">
                <div className="h-2 w-20 bg-gray-700 rounded animate-pulse" />
                <div className="h-1.5 w-24 bg-gray-800 rounded" />
                <div className="h-2 w-12 bg-[#00f0ff]/20 rounded mt-1" />
              </div>
            </div>
            <div className="absolute bottom-4 right-4 font-mono text-[9px] text-[#00f0ff] bg-black/40 px-2 py-0.5 rounded-md">
              P2P Textbook Circular Economy
            </div>
          </div>
        );
      case 'real-time-weather':
        return (
          <div className="relative w-full h-48 bg-gradient-to-b from-[#1b1025] to-[#04050d] rounded-t-2xl border-b border-gray-800/80 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#ff007f10_1px,transparent_1px)] bg-[size:14px_14px]" />
            <div className="flex flex-col items-center gap-1.5 bg-[#160e22]/90 border border-gray-800/80 p-4 rounded-xl z-10 w-2/3 shadow-xl">
              <CloudSun className="w-10 h-10 text-[#ff007f] animate-bounce" />
              <div className="text-xl font-display font-bold text-white">28°C</div>
              <div className="font-mono text-[8.5px] text-[#00f0ff] tracking-widest uppercase">Humidity: 64% | Scattered Clouds</div>
            </div>
            <div className="absolute top-4 right-4 font-mono text-[9px] text-[#00f0ff] bg-black/40 px-2 py-0.5 rounded-md">
              OpenWeather API Live
            </div>
          </div>
        );
      case 'campus-to-career':
        return (
          <div className="relative w-full h-48 bg-radial from-[#0d102e] to-[#04050d] rounded-t-2xl border-b border-gray-800/80 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.04)_1px,transparent_1px)] bg-[size:16px_16px]" />
            <div className="flex flex-col items-center gap-2 bg-[#08091a]/95 border border-[#00f0ff]/30 p-4 rounded-xl z-10 w-4/5 text-center shadow-2xl">
              <Award className="w-8 h-8 text-[#00f0ff] animate-pulse" />
              <div className="font-display font-bold text-white text-xs">Yi-Hackathon 1st Rank Winner</div>
              <div className="font-mono text-[8px] text-gray-500">Jamshedpur IDS Showcase 2026</div>
            </div>
            <div className="absolute top-4 left-4 font-mono text-[9px] text-[#00f0ff] bg-black/40 px-2 py-0.5 rounded-md">
              Placement Automator
            </div>
          </div>
        );
      case 'event-management':
        return (
          <div className="relative w-full h-48 bg-radial from-[#120a1b] via-[#05050c] to-[#04050d] rounded-t-2xl border-b border-gray-800/80 flex items-center justify-center overflow-hidden">
            <div className="absolute top-4 left-4 font-mono text-[9px] text-[#ff007f] bg-black/40 px-2 py-0.5 rounded-md">
              Hack Horizon 2.0 Hackathon
            </div>
            <div className="flex gap-2 w-4/5">
              <div className="flex-1 bg-[#0b0c16]/90 border border-[#ff007f]/20 p-3 rounded-lg flex flex-col justify-between h-24 shadow-md">
                <span className="font-mono text-[8px] text-gray-500">REPORTS</span>
                <span className="font-display font-semibold text-white text-[11px]">Paperless Logs</span>
                <div className="w-full h-1 bg-gray-800 rounded overflow-hidden">
                  <div className="w-2/3 h-full bg-gradient-to-r from-[#ff007f] to-[#00f0ff]" />
                </div>
              </div>
              <div className="flex-1 bg-[#0b0c16]/90 border border-[#00f0ff]/20 p-3 rounded-lg flex flex-col justify-between h-24 shadow-md">
                <span className="font-mono text-[8px] text-gray-500">RSVP FEED</span>
                <span className="font-display font-semibold text-white text-[11px]">Campus Drives</span>
                <span className="font-mono text-[9px] text-green-400">92+ Registered</span>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="relative py-24 bg-[#05050a]/40 backdrop-blur-md border-b border-[#00f0ff]/5 overflow-hidden">
      {/* Accent lighting glows */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-[#00f0ff]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#ff007f]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#00f0ff]">
              Recent Works
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            Recent <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#ff007f]">Projects</span>
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Here are some of the secure canteen ordering, book trading, live weather API, and prize-winning hackathon automation systems I have built.
          </p>
        </div>

        {/* Projects Grid (Two columns on desktop as requested) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsList.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -6 }}
              className="group bg-[#090a18]/45 backdrop-blur-md border border-gray-800/80 hover:border-gray-700 rounded-2xl flex flex-col justify-between shadow-xl overflow-hidden transition-all duration-300"
            >
              <div>
                {/* Simulated Custom UI Screenshot Mockup */}
                {renderProjectMockup(project.id)}

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#0c0e25] border border-gray-800">
                      {getProjectIcon(project.id)}
                    </div>
                    <h3 className="font-display font-bold text-white text-lg tracking-tight group-hover:text-[#00f0ff] transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[10px] font-mono font-medium tracking-wide bg-[#0c0d23] border border-gray-800 text-[#00f0ff]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#00f0ff]/10 to-transparent border border-[#00f0ff]/30 hover:border-[#00f0ff] text-white font-semibold text-xs transition-all duration-300 flex items-center justify-center gap-1.5 group/btn cursor-pointer"
                >
                  <Info className="w-4 h-4 text-[#00f0ff]" />
                  View Features
                </button>
                <a
                  href="#contact"
                  className="px-4 py-3 rounded-xl border border-gray-800 hover:border-[#ff007f] bg-black/40 text-gray-400 hover:text-white text-xs font-semibold transition-all duration-300 flex items-center gap-1 group/collab"
                >
                  Collaborate
                  <ChevronRight className="w-4 h-4 group-hover/collab:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating In-Depth Project Drawer / Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                className="relative bg-[#080916] border border-gray-800 max-w-lg w-full rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden neon-glow-blue z-10"
              >
                {/* Cyber Glow Accent */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00f0ff] to-[#ff007f]" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 text-gray-500 hover:text-white rounded-lg bg-black/40 hover:bg-gray-800/40 transition-all border border-transparent hover:border-gray-800"
                >
                  <X className="w-4 h-4 text-white" />
                </button>

                {/* Modal Title */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-xl bg-[#0b0c1e] border border-gray-800 text-[#00f0ff]">
                    {getProjectIcon(selectedProject.id)}
                  </div>
                  <h3 className="font-display font-extrabold text-white text-xl tracking-tight">
                    {selectedProject.title}
                  </h3>
                </div>

                {/* Feature Description */}
                <div className="space-y-4">
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {selectedProject.description}
                  </p>

                  <div className="space-y-3 pt-4 border-t border-gray-800">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[#00f0ff] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#ff007f]" /> Key Accomplishments:
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.details.map((detail, index) => (
                        <li key={index} className="flex items-start gap-2.5 text-gray-400 text-xs sm:text-sm leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] shrink-0 mt-1.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-6">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[9px] font-mono bg-black border border-gray-800 text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Collaboration Button */}
                <div className="mt-8 flex gap-4">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="flex-1 py-3 rounded-xl border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors bg-black/20"
                  >
                    Close Panel
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#ff007f] text-black font-bold text-xs uppercase tracking-wider text-center hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                  >
                    Collaborate On This
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
