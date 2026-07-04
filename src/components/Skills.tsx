import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code,
  Layers,
  Cpu,
  Database,
  Terminal,
  BrainCircuit,
  Bot,
  Box,
  GitBranch,
  Users,
  BarChart3,
  LineChart,
  Zap,
  Globe,
  Compass,
  FileCode,
} from 'lucide-react';
import { portfolioData } from '../data';
import { Skill } from '../types';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const skillsList = portfolioData.skills;

  const categories = [
    { id: 'all', label: 'All Tech' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend & DB' },
    { id: 'ai', label: 'AI & 3D Mesh' },
    { id: 'tools', label: 'Collaboration' },
    { id: 'analytics', label: 'Analytics' },
  ];

  const getSkillIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'react':
        return <Cpu className="w-6 h-6 text-[#00f0ff]" />;
      case 'html5':
        return <Globe className="w-6 h-6 text-[#ff007f]" />;
      case 'css3':
        return <Layers className="w-6 h-6 text-[#00f0ff]" />;
      case 'javascript (es6+)':
        return <FileCode className="w-6 h-6 text-[#ff007f]" />;
      case 'tailwind css':
        return <Zap className="w-6 h-6 text-[#00f0ff]" />;
      case 'node.js':
        return <Terminal className="w-6 h-6 text-[#ff007f]" />;
      case 'express.js':
        return <Cpu className="w-6 h-6 text-[#00f0ff]" />;
      case 'mysql':
        return <Database className="w-6 h-6 text-[#ff007f]" />;
      case 'python':
        return <Code className="w-6 h-6 text-[#00f0ff]" />;
      case 'pytorch':
        return <BrainCircuit className="w-6 h-6 text-[#ff007f]" />;
      case 'diffusers':
        return <Compass className="w-6 h-6 text-[#00f0ff]" />;
      case 'openai api':
        return <Bot className="w-6 h-6 text-[#ff007f]" />;
      case '3d generation':
        return <Box className="w-6 h-6 text-[#00f0ff]" />;
      case 'git/github':
        return <GitBranch className="w-6 h-6 text-[#ff007f]" />;
      case 'agile project management':
        return <Layers className="w-6 h-6 text-[#00f0ff]" />;
      case 'team coordination':
        return <Users className="w-6 h-6 text-[#ff007f]" />;
      case 'microsoft power bi':
        return <BarChart3 className="w-6 h-6 text-[#00f0ff]" />;
      case 'data visualization':
        return <LineChart className="w-6 h-6 text-[#ff007f]" />;
      default:
        return <Code className="w-6 h-6 text-[#00f0ff]" />;
    }
  };

  const filteredSkills = selectedCategory === 'all'
    ? skillsList
    : skillsList.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="relative py-24 bg-[#070814] overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-[#00f0ff]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] rounded-full bg-[#ff007f]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#00f0ff]">
              Core Stack
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#ff007f]">Technologies</span>
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            I work with modern tools and research pipelines to build fast, scalable, and highly efficient AI-driven web applications.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium border transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-[#00f0ff]/20 to-[#ff007f]/20 border-[#00f0ff] text-white shadow-md'
                  : 'bg-[#090a16]/40 border-gray-800 text-gray-400 hover:text-white hover:border-[#00f0ff]/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill: Skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={skill.name}
                className="group relative bg-[#090a18]/60 hover:bg-[#0c0e25]/80 border border-gray-800 hover:border-[#00f0ff]/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#00f0ff]/5"
              >
                {/* Accent glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#00f0ff]/5 to-[#ff007f]/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none" />

                <div className="flex items-start gap-4 relative z-10">
                  {/* Skill Icon */}
                  <div className="p-3 rounded-xl bg-[#0d0e22] border border-gray-800 group-hover:border-[#00f0ff]/30 transition-all">
                    {getSkillIcon(skill.name)}
                  </div>
                  
                  {/* Skill Details */}
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-white group-hover:text-[#00f0ff] transition-colors text-base">
                      {skill.name}
                    </h3>
                    <p className="text-gray-400 text-xs leading-relaxed group-hover:text-gray-300 transition-colors">
                      {skill.description}
                    </p>
                  </div>
                </div>

                {/* Cyber accent line */}
                <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/10 to-transparent group-hover:via-[#00f0ff]/40 transition-all duration-300" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
