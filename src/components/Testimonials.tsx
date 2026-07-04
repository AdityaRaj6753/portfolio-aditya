import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { portfolioData } from '../data';

export default function Testimonials() {
  const testimonials = portfolioData.testimonials;
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="relative py-24 bg-[#05050a] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#ff007f]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff007f]/10 border border-[#ff007f]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff007f]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#ff007f]">
              Recommendation Letters
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            Academic & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff007f] to-[#00f0ff]">Industry Feedback</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Feedback and endorsements from university mentors, supervisors, and colleagues I have partnered with.
          </p>
        </div>

        {/* Carousel Slider Card */}
        <div className="relative flex items-center justify-center min-h-[350px]">
          
          {/* Navigation - Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute -left-4 sm:-left-12 p-3 rounded-full bg-[#080916] hover:bg-[#0c0e2a] border border-gray-800 hover:border-[#00f0ff]/50 text-gray-400 hover:text-[#00f0ff] transition-all cursor-pointer z-20 shadow-lg"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Testimonial Active Display Card */}
          <div className="w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.4 }}
                className="relative bg-[#080916]/80 border border-gray-800 rounded-3xl p-8 sm:p-12 text-center overflow-hidden shadow-2xl neon-glow-pink"
              >
                {/* Large Background Quote Symbol */}
                <Quote className="absolute -top-6 -left-6 w-32 h-32 text-gray-800/10 pointer-events-none transform -rotate-12" />

                <div className="flex flex-col items-center space-y-6 relative z-10">
                  {/* Star Rating */}
                  <div className="flex gap-1.5">
                    {Array.from({ length: testimonials[currentIndex].stars }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Testimonial Core Text */}
                  <blockquote className="text-base sm:text-lg text-gray-300 italic leading-relaxed font-sans max-w-2xl">
                    "{testimonials[currentIndex].text}"
                  </blockquote>

                  {/* Recommender Details */}
                  <div className="space-y-1 pt-4 border-t border-gray-800/60 w-3/4">
                    <h3 className="font-display font-bold text-white text-lg sm:text-xl tracking-wide">
                      {testimonials[currentIndex].name}
                    </h3>
                    <p className="font-mono text-xs text-[#00f0ff]">
                      {testimonials[currentIndex].role}
                    </p>
                    <p className="font-mono text-[10px] text-gray-500 mt-1">
                      {testimonials[currentIndex].date}
                    </p>
                  </div>
                </div>

                {/* Subtly glowing lines */}
                <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#ff007f]/20 to-transparent" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation - Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute -right-4 sm:-right-12 p-3 rounded-full bg-[#080916] hover:bg-[#0c0e2a] border border-gray-800 hover:border-[#00f0ff]/50 text-gray-400 hover:text-[#00f0ff] transition-all cursor-pointer z-20 shadow-lg"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

        {/* Carousel Dots Indicators */}
        <div className="flex justify-center items-center gap-2.5 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? 'w-8 bg-[#00f0ff]'
                  : 'w-2.5 bg-gray-800 hover:bg-gray-600'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
