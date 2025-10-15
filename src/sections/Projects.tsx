'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: 'Netflix Clone',
    description:
      'A Netflix-inspired web app with dynamic content and responsive design using React and Tailwind CSS.',
    link: 'https://github.com/Delta-devox/Netflex-clone',
    image:
      '/netflix.jpg',
  },
  {
    title: 'Travelling Website',
    description:
      'A modern travel landing page showcasing destinations and travel packages.',
    link: 'https://github.com/Delta-devox/travelling',
    demo: 'https://www.loom.com/share/72a5584cd339470081dfa00225e1cd85?sid=0ff9a84a-1253-4914-8364-ee2dc87e3fce',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: '3D Portfolio',
    description:
      'A visually interactive 3D portfolio built using Three.js and React Three Fiber.',
    link: 'https://github.com/Delta-devox/3d-Portfolio',
    demo:'https://www.loom.com/share/981ea8fa6f3f49579d0ec1dd9ddcd075?sid=779dff4d-dc22-4661-9ca9-4d50b95563ed',
    image:
      '/portfolio.jpg',
  },
  {
    title: 'RentalCars',
    description:
      'A car rental booking platform with search filters and responsive UI.',
    link: 'https://github.com/Delta-devox/RentalCars',
    demo:'https://www.loom.com/share/4bc9831262b14c85b0673e6f25ffab5b?sid=d0025caf-4fb2-4baf-8556-be08863d9f34',
    image:
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'News Magazine',
    description:
      'A stylish online magazine platform with category-based routing and blog layout.',
    link: 'https://github.com/Delta-devox/New-magazine',
    demo:'https://www.loom.com/share/3b3580d57532444899049cf28c40efdf?sid=c4cce5ba-cda0-4da6-9f4a-e61604f77a1b',
    image:
      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'URL Shortener',
    description:
      'A minimalistic and functional URL shortener built with modern stack and analytics support.',
    link: 'https://github.com/Delta-devox/Url_shortner',
    demo:'#',
    image:
      'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-20 bg-gradient-to-b from-black via-gray-900 to-black text-white"
    >
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500"
        >
          My Work
        </motion.h2>
        <p className="text-gray-400 mt-3">A collection of projects I’ve built & loved 🚀</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden shadow-lg group bg-gray-800/40 border border-gray-700 hover:border-cyan-500/30 transition-all"
          >
            {/* Project Image */}
            <div className="h-56 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                width={500}
                height={500}
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Project Info */}
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4">{project.description}</p>

              <div className="flex gap-3">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-600 hover:bg-cyan-500 transition text-sm font-semibold"
                >
                  <FaGithub /> GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-500 hover:border-cyan-400 text-gray-300 hover:text-cyan-400 transition text-sm font-semibold"
                >
                  <FaExternalLinkAlt /> Demo
                </a>
              </div>
            </div>

            {/* Overlay Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
