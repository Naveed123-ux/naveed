import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  title: string;
  description: string;
  role: string;
  tech: string[];
  image: string;
  shortDescription: string;
}

interface ProjectsProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

const Projects: React.FC<ProjectsProps> = ({ projects, onProjectClick }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9 
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  return (
    <section className="py-16 md:py-24" id="projects">
      <motion.h2 
        className="text-4xl md:text-5xl font-bold mb-16 text-center tracking-tight"
        style={{ fontFamily: 'var(--font-heading)' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Featured Projects
      </motion.h2>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className="glassmorphism rounded-3xl p-6 flex flex-col gap-4 group transition-all duration-300 hover:border-[var(--neon-accent)]/50 border border-transparent cursor-pointer overflow-hidden"
            variants={itemVariants}
            onClick={() => onProjectClick(project)}
            whileHover={{ 
              y: -8,
              scale: 1.02,
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-2xl overflow-hidden">
              <motion.img 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-300" 
                src={project.image}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div>
              <motion.h3 
                className="text-xl font-bold mb-2 tracking-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {project.title}
              </motion.h3>
              <motion.p 
                className="text-[var(--project-text)] text-sm transition-colors duration-500 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {project.shortDescription}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;