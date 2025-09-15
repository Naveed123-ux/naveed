import React from 'react';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  const skills = [
    'JavaScript', 'React', 'Node.js', 'Python', 'Django', 
    'PostgreSQL', 'HTML', 'CSS', 'Git', 'AWS'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.8 
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  return (
    <section className="py-16 md:py-24" id="skills">
      <motion.h2 
        className="text-4xl md:text-5xl font-bold mb-16 text-center tracking-tight"
        style={{ fontFamily: 'var(--font-heading)' }}
        variants={itemVariants}
      >
        Skills & Expertise
      </motion.h2>
      <motion.div 
        className="flex flex-wrap justify-center gap-3 sm:gap-4"
        variants={containerVariants}
      >
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            className="skill-card glassmorphism flex h-12 sm:h-14 items-center justify-center gap-x-3 rounded-full px-6 sm:px-8 transition-all duration-300 cursor-default border border-transparent hover:border-[var(--neon-accent)]/30"
            variants={itemVariants}
            whileHover={{ 
              y: -4,
              boxShadow: '0 0 15px 0 var(--neon-accent)',
              scale: 1.05,
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.95 }}
          >
            <p className="text-sm sm:text-base font-medium tracking-wide">{skill}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;