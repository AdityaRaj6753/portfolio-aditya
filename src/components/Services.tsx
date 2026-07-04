import { motion } from 'motion/react';
import {
  Globe,
  Cpu,
  BookOpen,
  BarChart3,
  Users,
  Database,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { portfolioData } from '../data';

export default function Services() {
  const servicesList = portfolioData.services;

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'fullstack':
        return <Globe className="w-8 h-8 text-[#00f0ff]" />;
      case 'ai3d':
        return <Cpu className="w-8 h-8 text-[#ff007f]" />;
      case 'campus':
        return <BookOpen className="w-8 h-8 text-[#00f0ff]" />;
      case 'analytics':
        return <BarChart3 className="w-8 h-8 text-[#ff007f]" />;
      case 'collab':
        return <Users className="w-8 h-8 text-[#00f0ff]" />;
      case 'db':
        return <Database className="w-8 h-8 text-[#ff007f]" />;
      case 'uiux':
        return <Layers className="w-8 h-8 text-[#00f0ff]" />;
      default:
        return <Globe className="w-8 h-8 text-[#00f0ff]" />;
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section id="services" className="relative py-24 bg-[#05050a] overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#ff007f]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] bg-[#00f0ff]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff007f]/10 border border-[#ff007f]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff007f]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#ff007f]">
              My Offerings
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            Services <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff007f] to-[#00f0ff]">I Provide</span>
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            I offer reliable design, data analytics, and full-stack software development services focused on delivering highly practical digital experiences.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {servicesList.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              className="group relative bg-[#080916]/80 hover:bg-[#0c0e2a]/90 border border-gray-800 hover:border-[#ff007f]/40 rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Radial glow background effect on hover */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#ff007f]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-tr-2xl" />

              <div className="space-y-6">
                {/* Service Icon */}
                <div className="p-4 rounded-xl bg-[#0b0c1e] border border-gray-800 inline-block group-hover:border-[#ff007f]/30 transition-all">
                  {getServiceIcon(service.id)}
                </div>

                <div className="space-y-3">
                  <h3 className="font-display font-bold text-white text-lg group-hover:text-[#ff007f] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Action indicator at bottom */}
              <div className="mt-8 pt-4 border-t border-gray-800/60 flex items-center justify-between text-xs font-mono text-gray-500 group-hover:text-[#ff007f] transition-colors">
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
