import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  role: string;
  tech: string[];
  image: string;
  shortDescription: string;
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <motion.div 
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[var(--modal-bg)] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div 
        className="glassmorphism w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative p-6 sm:p-8 text-[var(--text-color)] bg-[var(--modal-content-bg)]"
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <motion.button 
          className="absolute top-4 right-4 text-[var(--text-color)] hover:text-[var(--neon-accent)] transition-colors z-10"
          onClick={onClose}
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
        >
          <X className="w-8 h-8" />
        </motion.button>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <img 
              alt={project.title}
              className="w-full h-auto rounded-2xl shadow-lg mb-6" 
              src={project.image}
            />
            <h4 className="text-lg font-bold mb-4 text-[var(--modal-heading)] tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, index) => (
                <motion.div
                  key={tech}
                  className="glassmorphism flex h-10 items-center justify-center gap-x-2 rounded-full px-4 text-sm font-medium border border-[var(--neon-accent)]/20"
                  style={{ fontFamily: 'var(--font-mono)' }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {tech}
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.h3 
              className="text-3xl sm:text-4xl font-bold mb-6 text-[var(--modal-heading)] tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {project.title}
            </motion.h3>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h4 className="text-lg font-bold mb-3 text-[var(--modal-heading)] tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>Description</h4>
              <p className="text-base text-[var(--modal-text)] mb-8 leading-relaxed font-light">{project.description}</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h4 className="text-lg font-bold mb-3 text-[var(--modal-heading)] tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>Role & Responsibilities</h4>
              <p className="text-base text-[var(--modal-text)] leading-relaxed font-light">{project.role}</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;