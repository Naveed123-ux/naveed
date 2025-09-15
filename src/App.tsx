import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ProjectModal from './components/ProjectModal';

interface Project {
  title: string;
  description: string;
  role: string;
  tech: string[];
  image: string;
  shortDescription: string;
}

function App() {
  const [isDark, setIsDark] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [scrollY, setScrollY] = useState(0);

  const projects: Project[] = [
    {
      title: 'Project Alpha',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      shortDescription: 'A web application for task management.',
      description: 'Project Alpha is a comprehensive task management application designed to help individuals and teams organize their workflow efficiently. It features an intuitive drag-and-drop interface, customizable project boards, and real-time collaboration tools.',
      role: 'As the lead full-stack developer, I was responsible for the entire development lifecycle, from conceptualization to deployment. This included designing the database schema, building the RESTful API with Node.js and Express, and creating a dynamic and responsive front-end using React and Redux.',
      tech: ['React', 'Node.js', 'PostgreSQL']
    },
    {
      title: 'Project Beta',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      shortDescription: 'An e-commerce platform with user authentication.',
      description: 'Project Beta is a full-featured e-commerce platform built with Python and Django. It supports user authentication, product catalog management, a shopping cart, and a secure checkout process integrated with Stripe.',
      role: 'I handled the back-end development, focusing on creating a robust and scalable architecture with Django. My responsibilities included setting up the data models, implementing user authentication, and integrating the payment gateway. I also contributed to the front-end with HTML, CSS, and JavaScript.',
      tech: ['Python', 'Django', 'PostgreSQL']
    },
    {
      title: 'Project Gamma',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
      shortDescription: 'A social media dashboard with real-time updates.',
      description: 'Project Gamma is a dynamic social media dashboard that provides real-time analytics and updates. It connects to various social media APIs to fetch and display data in a visually appealing and easy-to-understand format.',
      role: 'My primary role was on the front-end, where I used React and D3.js to create interactive data visualizations. I was also responsible for integrating the application with third-party APIs and ensuring a seamless and performant user experience.',
      tech: ['React', 'JavaScript', 'AWS']
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      document.body.style.setProperty('--scroll-y', window.scrollY.toString());
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--gradient-from)] via-[var(--gradient-via)] to-[var(--gradient-to)] z-[-1] transition-colors duration-500 parallax-bg" 
           style={{ transform: 'translateZ(-1px) scale(1.5)' }}></div>
      
      <motion.div 
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--primary-color)] rounded-full filter blur-3xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ transform: 'translateZ(-2px) scale(2)' }}
      />
      
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--secondary-color)] rounded-full filter blur-3xl opacity-20"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        style={{ transform: 'translateZ(-3px) scale(2.5)' }}
      />

      <div className="layout-container flex h-full grow flex-col [perspective:1px]">
        <Header isDark={isDark} setIsDark={setIsDark} />

        <main className="flex-1 px-4 sm:px-6 md:px-12 lg:px-20 py-16">
          <div className="max-w-6xl mx-auto">
            <Hero />
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={sectionVariants}
            >
              <About />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              <Skills />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionVariants}
            >
              <Projects projects={projects} onProjectClick={setSelectedProject} />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={sectionVariants}
            >
              <Contact />
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>

      <BackToTop scrollY={scrollY} />

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;