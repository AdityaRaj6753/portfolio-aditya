import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Terminal, Sparkles, Database, Cpu, BrainCircuit, Code } from 'lucide-react';
import { portfolioData } from '../data';

export default function Hero() {
  const { name, title, paragraph, ctaProjects } = portfolioData.hero;

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const techOrbits = [
    { icon: <Cpu className="w-5 h-5 text-[#00f0ff]" />, label: 'React', delay: 0, x: -110, y: -70 },
    { icon: <BrainCircuit className="w-5 h-5 text-[#ff007f]" />, label: 'PyTorch', delay: 1, x: 120, y: -90 },
    { icon: <Database className="w-5 h-5 text-[#00f0ff]" />, label: 'MySQL', delay: 2, x: 130, y: 70 },
    { icon: <Terminal className="w-5 h-5 text-[#ff007f]" />, label: 'Python', delay: 3, x: -120, y: 80 },
    { icon: <Sparkles className="w-5 h-5 text-[#00f0ff]" />, label: 'Diffusers', delay: 4, x: 0, y: -140 },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-radial from-[#0c0d1b] via-[#05050a] to-[#05050a]"
    >
      {/* Background Cyber Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#00f0ff]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#ff007f]/10 blur-[120px] pointer-events-none" />
      
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_1px,#05050a_1px),linear-gradient(90deg,rgba(18,16,16,0)_1px,#05050a_1px)] bg-[size:40px_40px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Hero Copy (7 cols on lg) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/20 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#00f0ff]">
              Available for Collaborations
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg font-mono text-gray-400 mb-2"
          >
            Hi, I'm
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight text-white mb-4 leading-none"
          >
            <span className="bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
              {name}
            </span>
          </motion.h1>

          <motion.h3
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl sm:text-2xl font-display font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-sky-400 to-[#ff007f] mb-6 leading-relaxed"
          >
            {title}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl mb-10"
          >
            {paragraph}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              onClick={(e) => handleSmoothScroll(e, 'projects')}
              className="px-8 py-4 rounded-xl text-center bg-gradient-to-r from-[#00f0ff] to-[#00bcff] hover:from-[#00bcff] hover:to-[#ff007f] text-black hover:text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-[#00f0ff]/20 hover:shadow-[#ff007f]/30"
            >
              {ctaProjects}
            </a>
            <a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, 'contact')}
              className="px-8 py-4 rounded-xl text-center border border-gray-700 hover:border-[#ff007f] bg-[#05050a]/60 hover:bg-[#ff007f]/5 text-gray-300 hover:text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Hire Me
              <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform inline-block">↗</span>
            </a>
          </motion.div>
        </div>

        {/* Hero Graphic / Interactive Cyber Avatar (5 cols on lg) */}
        <div className="lg:col-span-5 flex items-center justify-center relative mt-10 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] flex items-center justify-center"
          >
            {/* Ambient Back Glows */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#00f0ff]/20 to-[#ff007f]/20 blur-xl animate-pulse-slow" />
            
            {/* Outer Concentric Glowing Rings */}
            <div className="absolute inset-2 rounded-full border border-dashed border-[#00f0ff]/20 animate-spin" style={{ animationDuration: '40s' }} />
            <div className="absolute inset-6 rounded-full border border-[#ff007f]/10 animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />
            
            {/* Main Circle Visual Frame */}
            <div className="absolute inset-10 rounded-full bg-[#070814] border-2 border-[#00f0ff]/30 flex items-center justify-center overflow-hidden neon-glow-blue z-10">
              <div className="absolute inset-1 bg-gradient-to-b from-[#0e1026] to-[#05050c] rounded-full flex flex-col items-center justify-center p-6 text-center">
                {/* Visual Silhouette Avatar */}
                <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-[#00f0ff]/20 to-[#ff007f]/20 p-1 mb-3 flex items-center justify-center">
                  <img
                    src="https://cdn.corenexis.com/f/r43ByWm6pXo.png"
                    alt="Aditya Raj"
                    className="w-full h-full rounded-full object-cover border border-[#00f0ff]/20 z-10"
                    style={{ borderRadius: '50%', objectFit: 'cover' }}
                  />
                  {/* Glowing core */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#ff007f] opacity-20 blur-md" />
                </div>
                <h4 className="font-display font-semibold text-white text-base">Aditya Raj</h4>
                <p className="font-mono text-[10px] text-gray-500 mt-1">CS Engineering Student</p>
                <p className="font-mono text-[10px] text-[#00f0ff] tracking-wider mt-0.5">@ ARKA JAIN University</p>
              </div>
            </div>

            {/* Orbiting Tech Nodes */}
            {techOrbits.map((node, idx) => (
              <motion.div
                key={idx}
                animate={{
                  y: [node.y, node.y - 8, node.y],
                  x: [node.x, node.x + 4, node.x],
                }}
                transition={{
                  duration: 5 + idx,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: node.delay,
                }}
                className="absolute z-20 flex flex-col items-center group cursor-pointer"
                style={{
                  transform: `translate(${node.x}px, ${node.y}px)`,
                }}
              >
                <div className="p-3 rounded-xl bg-[#090a16]/90 border border-[#00f0ff]/30 hover:border-[#ff007f]/80 shadow-md backdrop-blur-md hover:scale-115 transition-all duration-300">
                  {node.icon}
                </div>
                {/* Tech node label */}
                <span className="opacity-0 group-hover:opacity-100 absolute -bottom-6 font-mono text-[10px] bg-[#05050a] border border-[#00f0ff]/30 text-[#00f0ff] px-2 py-0.5 rounded-md whitespace-nowrap transition-opacity pointer-events-none shadow-sm z-30">
                  {node.label}
                </span>
                {/* Connecting subtle vector lines */}
                <div className="absolute w-[2px] h-6 bg-gradient-to-b from-[#00f0ff]/30 to-transparent -top-6 pointer-events-none group-hover:from-[#ff007f]/50" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-10">
        <span className="font-mono text-[10px] tracking-widest text-gray-500 uppercase">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="p-1 rounded-full border border-gray-700 bg-[#05050a]/50"
        >
          <ArrowDown className="w-4 h-4 text-[#00f0ff]" />
        </motion.div>
      </div>
    </section>
  );
}
