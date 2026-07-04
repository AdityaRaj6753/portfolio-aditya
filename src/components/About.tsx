import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, FileText, Code2, GraduationCap, Briefcase, Award } from 'lucide-react';
import { portfolioData } from '../data';

export default function About() {
  const { title, bio } = portfolioData.about;
  const [activeTab, setActiveTab] = useState<'info' | 'edu' | 'exp'>('info');

  const tabs = [
    { id: 'info' as const, label: 'Identity', icon: <User className="w-4 h-4" /> },
    { id: 'edu' as const, label: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'exp' as const, label: 'Experience', icon: <Briefcase className="w-4 h-4" /> },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#05050a] overflow-hidden">
      {/* Abstract Background Glows */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#ff007f]/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] rounded-full bg-[#00f0ff]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Cyber-Terminal Card (5 cols) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full bg-[#080916]/90 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl neon-glow-blue"
            >
              {/* Terminal Header */}
              <div className="bg-[#05050d] px-5 py-4 border-b border-gray-800 flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="font-mono text-[10px] text-gray-500 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-[#00f0ff]" />
                  developer_profile.sh
                </div>
                <span className="w-4" />
              </div>

              {/* Tab Selector */}
              <div className="bg-[#060710] flex border-b border-gray-800">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 py-3 px-4 text-xs font-mono font-medium flex items-center justify-center gap-2 border-r last:border-r-0 border-gray-800 transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#080916] text-[#00f0ff] border-b-2 border-b-[#00f0ff]'
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Terminal Body */}
              <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed text-gray-300 min-h-[280px]">
                {activeTab === 'info' && (
                  <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                    <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-[#00f0ff]/20 to-[#ff007f]/20 p-0.5 shrink-0">
                      <img
                        src="https://cdn.corenexis.com/f/r43ByWm6pXo.png"
                        alt="Aditya Raj"
                        className="w-full h-full rounded-2xl object-cover border border-[#00f0ff]/20 z-10"
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <div className="space-y-3 flex-1 w-full">
                      <p className="text-gray-500"># Developer Profile Details</p>
                      <div className="grid grid-cols-3 gap-1">
                        <span className="text-[#ff007f]">name:</span>
                        <span className="col-span-2 text-white">"Aditya Raj"</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1">
                        <span className="text-[#ff007f]">role:</span>
                        <span className="col-span-2 text-[#00f0ff]">"Full-Stack & AI Dev"</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1">
                        <span className="text-[#ff007f]">university:</span>
                        <span className="col-span-2 text-white">"ARKA JAIN University"</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1">
                        <span className="text-[#ff007f]">location:</span>
                        <span className="col-span-2 text-white">"Jamshedpur, India"</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1">
                        <span className="text-[#ff007f]">status:</span>
                        <span className="col-span-2 text-green-400">"4th-Year CSE Student"</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1">
                        <span className="text-[#ff007f]">interests:</span>
                        <span className="col-span-2 text-[#00f0ff]">["Web_Dev", "GenAI", "3D_Mesh"]</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'edu' && (
                  <div className="space-y-4">
                    <p className="text-gray-500"># Academic Credentials</p>
                    <div className="border-l-2 border-[#00f0ff] pl-3 py-1 space-y-1">
                      <p className="font-semibold text-white">B.Tech in Computer Science & Eng.</p>
                      <p className="text-gray-400 text-[11px]">ARKA JAIN University, Jamshedpur</p>
                      <p className="text-[#00f0ff] text-[10px]">Expected Graduation: June 2027</p>
                    </div>
                    <div className="border-l-2 border-gray-800 pl-3 py-1 space-y-1">
                      <p className="font-semibold text-gray-400">Senior Secondary Education</p>
                      <p className="text-gray-500 text-[11px]">Jamshedpur, Jharkhand</p>
                      <p className="text-gray-500 text-[10px]">Focus: Physics, Chemistry & Mathematics</p>
                    </div>
                  </div>
                )}

                {activeTab === 'exp' && (
                  <div className="space-y-4">
                    <p className="text-gray-500"># Engineering Background</p>
                    <div className="border-l-2 border-[#ff007f] pl-3 py-1 space-y-1">
                      <p className="font-semibold text-white">AI Research Internship</p>
                      <p className="text-gray-400 text-[11px]">NIT Jamshedpur</p>
                      <p className="text-gray-500 text-[10px]">Text-to-3D Model (Python, PyTorch, Diffusers)</p>
                    </div>
                    <div className="border-l-2 border-gray-800 pl-3 py-1 space-y-1">
                      <p className="font-semibold text-gray-400">Data Analytics Intern</p>
                      <p className="text-gray-500 text-[11px]">Flandez Software Solutions</p>
                      <p className="text-gray-500 text-[10px]">Data Processing & Interactive Power BI</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Terminal Footer */}
              <div className="bg-[#05050d] px-5 py-3 border-t border-gray-800 flex items-center justify-between text-[10px] text-gray-500 font-mono">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Connected
                </span>
                <span>UTF-8</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Title & Bio Details (7 cols) */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-0.5 bg-[#00f0ff]" />
                <h2 className="text-sm font-mono tracking-widest text-[#00f0ff] uppercase">{title}</h2>
              </div>
              
              <h3 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
                Bridging The Gap Between <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-[#00f0ff] to-[#ff007f] bg-clip-text text-transparent">
                  High-Level AI & Practical Frontend
                </span>
              </h3>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                {bio}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-800">
                <div className="space-y-1">
                  <div className="text-2xl font-display font-bold text-white flex items-center">
                    4<span className="text-[#00f0ff] text-base font-normal ml-0.5">th</span>
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Year CSE Student</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-display font-bold text-white flex items-center">
                    2<span className="text-[#ff007f] text-sm font-normal ml-0.5">+</span>
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Research/Internships</div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-display font-bold text-white flex items-center">
                    5<span className="text-[#00f0ff] text-sm font-normal ml-0.5">+</span>
                  </div>
                  <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Campus/Web Projects</div>
                </div>
              </div>

              {/* Resume Download CTA */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#00f0ff]/10 to-transparent border border-[#00f0ff]/30 hover:border-[#ff007f] hover:from-[#ff007f]/5 hover:to-transparent text-gray-300 hover:text-white font-semibold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <FileText className="w-4 h-4 text-[#00f0ff] group-hover:text-[#ff007f] transition-all" />
                  View Portfolio Resume
                </a>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
