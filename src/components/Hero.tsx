import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center py-10 md:py-20" id="hero">
      <motion.div 
        className="relative w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <div className="absolute -inset-2 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] rounded-lg blur opacity-25"></div>
        <div 
          className="relative flex min-h-[400px] sm:min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-2xl items-center justify-center px-4 parallax-bg" 
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.8) 100%), url("https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=1600")`
          }}
        >
          <div className="flex flex-col gap-4 text-center parallax-content">
            <motion.h1 
              className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tight text-white leading-none"
              style={{ fontFamily: 'var(--font-heading)' }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Alex Johnson
            </motion.h1>
            <motion.h2 
              className="text-xl sm:text-2xl md:text-3xl font-light text-[var(--neon-accent)] tracking-wide"
              style={{ fontFamily: 'var(--font-body)' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              Full-Stack Developer & UI/UX Designer
            </motion.h2>
            <motion.p 
              className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto font-light leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
            >
              Crafting digital experiences with passion, precision, and a touch of magic
            </motion.p>
          </div>
          <motion.button 
            onClick={() => scrollToSection('projects')}
            className="mt-6 flex min-w-[120px] items-center justify-center rounded-full h-12 px-8 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] text-white text-base font-bold tracking-wide shadow-lg shadow-purple-500/20 hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300 parallax-content cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="truncate">View Projects</span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;