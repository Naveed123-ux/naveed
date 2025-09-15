import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <motion.footer 
      className="text-center py-8 border-t border-[var(--footer-border)] transition-colors duration-500"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <p className="text-[var(--project-text)] text-sm transition-colors duration-500">
        © 2024 Alex Johnson. All rights reserved.
      </p>
    </motion.footer>
  );
};

export default Footer;