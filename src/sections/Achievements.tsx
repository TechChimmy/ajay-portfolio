"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FaProjectDiagram, FaCode, FaRocket, FaGithub, FaExternalLinkAlt, FaAward } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiLighthouse } from "react-icons/si";
import { useState } from "react";

const achievements = [
  {
    icon: <FaProjectDiagram className="text-cyan-400 text-5xl" />,
    title: "15+ Real-World Projects",
    desc: "Developed and deployed multiple production-ready web apps including Netflix Clone, 3D Portfolio, and RentalCars using Next.js, TypeScript, and Tailwind CSS.",
    stats: "15 Projects",
    gradient: "from-cyan-500 to-blue-500",
    projects: ["Netflix Clone", "3D Portfolio", "RentalCars App", "E-commerce Platform"],
    link: "#projects"
  },
  {
    icon: <SiNextdotjs className="text-white text-5xl" />,
    title: "Advanced Next.js Developer",
    desc: "Built fast, SEO-optimized, and server-side rendered applications using App Router, ISR, and API integrations with Next.js 14.",
    stats: "Next.js 14",
    gradient: "from-gray-100 to-gray-400",
    features: ["App Router", "ISR", "API Routes", "SEO Optimized"],
    link: "#skills"
  },
  {
    icon: <FaCode className="text-green-400 text-5xl" />,
    title: "Full Stack Mastery",
    desc: "Integrated powerful backend APIs with Node.js, Express, and MongoDB — delivering secure and scalable solutions.",
    stats: "Full Stack",
    gradient: "from-green-500 to-emerald-500",
    technologies: ["Node.js", "Express", "MongoDB", "REST APIs"],
    link: "#skills"
  },
  {
    icon: <SiTailwindcss className="text-cyan-500 text-5xl" />,
    title: "UI Design & Animation Expert",
    desc: "Crafted visually immersive interfaces using Tailwind CSS, Framer Motion, and Three.js for creative and 3D experiences.",
    stats: "UI/UX Focus",
    gradient: "from-cyan-400 to-teal-500",
    tools: ["Tailwind CSS", "Framer Motion", "Three.js", "Figma"],
    link: "#projects"
  },
  {
    icon: <FaRocket className="text-yellow-400 text-5xl" />,
    title: "Performance & Optimization",
    desc: "Engineered responsive and high-performance UIs with Lighthouse scores above 95% — ensuring speed, stability, and delight.",
    stats: "95%+ Score",
    gradient: "from-yellow-500 to-orange-500",
    metrics: ["Lighthouse 95%+", "Fast Loading", "SEO Optimized", "Mobile First"],
    link: "#projects"
  },
  {
    icon: <FaGithub className="text-gray-300 text-5xl" />,
    title: "Open Source Contributor",
    desc: "Actively contributed to GitHub repositories, sharing reusable components, improving documentation, and enhancing community projects.",
    stats: "Open Source",
    gradient: "from-purple-500 to-pink-500",
    contributions: ["Components", "Documentation", "Bug Fixes", "Features"],
    link: "https://github.com"
  },
];

const stats = [
  { number: "15+", label: "Projects Completed", icon: <FaProjectDiagram /> },
  { number: "95%+", label: "Lighthouse Score", icon: <SiLighthouse /> },
  { number: "50k+", label: "Lines of Code", icon: <FaCode /> },
  { number: "100%", label: "Client Satisfaction", icon: <FaAward /> },
];

export default function AchievementsSection() {
  const [selectedAchievement, setSelectedAchievement] = useState<typeof achievements[0] | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="achievements" className="py-24 bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-20 h-20 bg-cyan-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-purple-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-yellow-400 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-block mb-4"
          >
            <FaAward className="text-6xl text-cyan-400" />
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Key Achievements
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Milestones that showcase my journey in web development and problem-solving capabilities
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 shadow-lg"
            >
              <div className="text-cyan-400 text-2xl mb-2 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ 
                scale: 1.02, 
                y: -5,
                transition: { duration: 0.2 }
              }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              onClick={() => setSelectedAchievement(item)}
              className="relative group cursor-pointer"
            >
              {/* Gradient Border Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300`}></div>
              
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 group-hover:border-cyan-400/50 shadow-2xl h-full flex flex-col">
                {/* Icon Container */}
                <motion.div
                  animate={{ 
                    rotate: hoveredCard === index ? 5 : 0,
                    scale: hoveredCard === index ? 1.1 : 1
                  }}
                  className="bg-gray-900 rounded-2xl p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center shadow-inner group-hover:shadow-cyan-500/20 transition-all duration-300"
                >
                  {item.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-4 text-white group-hover:text-cyan-300 transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {item.desc}
                </p>

                {/* Stats Badge */}
                <div className="mt-auto">
                  <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/30 px-4 py-2 rounded-full">
                    <span className="text-cyan-400 font-semibold text-sm">{item.stats}</span>
                    <FaExternalLinkAlt className="text-cyan-400 text-xs" />
                  </div>
                </div>

                {/* Hover Indicator */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: hoveredCard === index ? "100%" : 0 }}
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-b-2xl transition-all duration-300"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Achievement Detail Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50"
            onClick={() => setSelectedAchievement(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 max-w-md w-full border border-cyan-400/30 shadow-2xl"
            >
              <div className="text-center mb-6">
                <div className="inline-block bg-gray-900 rounded-2xl p-4 mb-4">
                  {selectedAchievement.icon}
                </div>
                <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                  {selectedAchievement.title}
                </h3>
                <div className="text-cyan-400/80 mb-4">{selectedAchievement.stats}</div>
              </div>

              <p className="text-gray-300 text-center mb-6 leading-relaxed">
                {selectedAchievement.desc}
              </p>

              {/* Dynamic Content based on achievement type */}
              <div className="bg-gray-900/50 rounded-xl p-4 mb-6">
                <h4 className="font-semibold text-cyan-300 mb-3 text-center">Highlights</h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {selectedAchievement.projects?.map((project, idx) => (
                    <span key={idx} className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-sm">
                      {project}
                    </span>
                  ))}
                  {selectedAchievement.features?.map((feature, idx) => (
                    <span key={idx} className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm">
                      {feature}
                    </span>
                  ))}
                  {selectedAchievement.technologies?.map((tech, idx) => (
                    <span key={idx} className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                  {selectedAchievement.tools?.map((tool, idx) => (
                    <span key={idx} className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-sm">
                      {tool}
                    </span>
                  ))}
                  {selectedAchievement.metrics?.map((metric, idx) => (
                    <span key={idx} className="bg-yellow-500/10 text-yellow-400 px-3 py-1 rounded-full text-sm">
                      {metric}
                    </span>
                  ))}
                  {selectedAchievement.contributions?.map((contribution, idx) => (
                    <span key={idx} className="bg-purple-500/10 text-purple-400 px-3 py-1 rounded-full text-sm">
                      {contribution}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedAchievement(null)}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 rounded-xl transition-colors duration-300"
              >
                Close Details
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}