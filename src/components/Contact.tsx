import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted');
  };

  return (
    <section className="py-16 md:py-24" id="contact">
      <motion.h2 
        className="text-4xl md:text-5xl font-bold mb-16 text-center tracking-tight"
        style={{ fontFamily: 'var(--font-heading)' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Let's Connect
      </motion.h2>
      <motion.p 
        className="text-center text-lg text-[var(--about-text)] mb-12 max-w-2xl mx-auto font-light"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Have a project in mind or just want to chat? I'd love to hear from you.
      </motion.p>
      <motion.form 
        className="max-w-2xl mx-auto flex flex-col gap-6"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.input 
          className="form-input w-full rounded-2xl text-[var(--text-color)] bg-[var(--input-bg)] focus:ring-2 focus:ring-[var(--neon-accent)] border-[var(--glass-border)] h-16 placeholder:text-[var(--input-placeholder)] px-6 py-4 text-base transition-all duration-500 font-light" 
          placeholder="Your Name" 
          type="text"
          required
          whileFocus={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        />
        <motion.input 
          className="form-input w-full rounded-2xl text-[var(--text-color)] bg-[var(--input-bg)] focus:ring-2 focus:ring-[var(--neon-accent)] border-[var(--glass-border)] h-16 placeholder:text-[var(--input-placeholder)] px-6 py-4 text-base transition-all duration-500 font-light" 
          placeholder="Your Email" 
          type="email"
          required
          whileFocus={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        />
        <motion.textarea 
          className="form-textarea w-full rounded-2xl text-[var(--text-color)] bg-[var(--input-bg)] focus:ring-2 focus:ring-[var(--neon-accent)] border-[var(--glass-border)] placeholder:text-[var(--input-placeholder)] px-6 py-4 text-base resize-none transition-all duration-500 font-light min-h-[120px]" 
          placeholder="Your Message" 
          rows={5}
          required
          whileFocus={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        />
        <motion.button 
          className="flex self-center min-w-[140px] items-center justify-center rounded-full h-14 px-10 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] text-white text-base font-semibold tracking-wide shadow-lg shadow-purple-500/20 hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300" 
          type="submit"
          whileHover={{ 
            scale: 1.05,
            boxShadow: '0 20px 25px -5px rgba(168, 85, 247, 0.4)'
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <span className="truncate">Send Message</span>
        </motion.button>
      </motion.form>
    </section>
  );
};

export default Contact;