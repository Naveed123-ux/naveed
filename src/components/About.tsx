import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section className="py-16 md:py-24" id="about">
      <motion.h2 
        className="text-4xl md:text-5xl font-bold mb-12 text-center tracking-tight"
        style={{ fontFamily: 'var(--font-heading)' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        About Me
      </motion.h2>
      <motion.div 
        className="glassmorphism rounded-3xl p-8 md:p-16 text-center max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        whileHover={{ 
          y: -5,
          transition: { duration: 0.3 }
        }}
      >
        <motion.p 
          className="text-lg md:text-xl leading-relaxed text-[var(--about-text)] transition-colors duration-500 font-light"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          I'm a passionate <span className="font-semibold text-[var(--neon-accent)]">full-stack developer</span> with a focus on creating innovative and user-friendly web applications. 
          With a background in computer science and a keen eye for design, I strive to deliver exceptional digital experiences that not only look beautiful but also solve real-world problems. 
          My expertise spans <span className="font-semibold">front-end and back-end development</span>, allowing me to handle projects from initial concept to final deployment with precision and creativity.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default About;