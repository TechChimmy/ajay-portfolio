"use client";

import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaGitAlt, FaCss3Alt, FaHtml5, FaFigma } from "react-icons/fa";
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiMongodb, SiThreedotjs } from "react-icons/si";
import { useState } from "react";

const skills = [
  { 
    name: "React", 
    icon: <FaReact className="text-sky-400" />, 
    level: 95,
    category: "Frontend",
    description: "Building interactive UIs with hooks, context, and modern patterns"
  },
  { 
    name: "Next.js", 
    icon: <SiNextdotjs className="text-white" />, 
    level: 90,
    category: "Fullstack",
    description: "SSR, SSG, API routes, and App Router expertise"
  },
  { 
    name: "TypeScript", 
    icon: <SiTypescript className="text-blue-500" />, 
    level: 88,
    category: "Language",
    description: "Type-safe development with interfaces and generics"
  },
  { 
    name: "Tailwind CSS", 
    icon: <SiTailwindcss className="text-cyan-400" />, 
    level: 92,
    category: "Styling",
    description: "Utility-first CSS and responsive design"
  },
  { 
    name: "Node.js", 
    icon: <FaNodeJs className="text-green-500" />, 
    level: 85,
    category: "Backend",
    description: "REST APIs, authentication, and server-side logic"
  },
  { 
    name: "MongoDB", 
    icon: <SiMongodb className="text-green-600" />, 
    level: 80,
    category: "Database",
    description: "NoSQL database design and aggregation pipelines"
  },
  { 
    name: "Three.js (3D)", 
    icon: <SiThreedotjs className="text-yellow-400" />, 
    level: 75,
    category: "3D & Graphics",
    description: "3D visualizations and interactive web experiences"
  },
  { 
    name: "HTML5", 
    icon: <FaHtml5 className="text-orange-500" />, 
    level: 98,
    category: "Fundamentals",
    description: "Semantic markup and modern HTML features"
  },
  { 
    name: "CSS3", 
    icon: <FaCss3Alt className="text-blue-500" />, 
    level: 95,
    category: "Styling",
    description: "Advanced layouts, animations, and CSS features"
  },
  { 
    name: "Git & GitHub", 
    icon: <FaGitAlt className="text-red-500" />, 
    level: 90,
    category: "Tools",
    description: "Version control, collaboration, and CI/CD workflows"
  },
   { 
  name: "Figma", 
  icon: <FaFigma className="text-purple-500" />, 
  level: 85,
  category: "Design",
  description: "UI/UX design, prototyping, and collaboration"
},
];

const categories = ["All", ...new Set(skills.map(skill => skill.category))];

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState<typeof skills[0] | null>(null);

  const filteredSkills = selectedCategory === "All" 
    ? skills 
    : skills.filter(skill => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-purple-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Skill Arsenal
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/30"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ 
                delay: index * 0.1, 
                duration: 0.5,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.05, 
                y: -5,
                transition: { duration: 0.2 }
              }}
              onClick={() => setSelectedSkill(skill)}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-2xl border border-gray-700 hover:border-cyan-400 cursor-pointer group relative overflow-hidden"
            >
              {/* Hover effect background */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                  {skill.name}
                </h3>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Proficiency</span>
                    <span className="font-semibold text-cyan-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                    <motion.div
                      className="h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </div>
                </div>

                <div className="text-xs text-cyan-400 font-semibold bg-cyan-400/10 px-3 py-1 rounded-full inline-block">
                  {skill.category}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall Proficiency */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 max-w-2xl mx-auto"
        >
          <h3 className="text-2xl font-bold mb-6 text-cyan-400">Overall Proficiency</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-cyan-400">4+</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400">50+</div>
              <div className="text-gray-400">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400">10+</div>
              <div className="text-gray-400">Technologies</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Skill Detail Modal */}
      {selectedSkill && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50"
          onClick={() => setSelectedSkill(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 max-w-md w-full border border-cyan-400/30"
          >
            <div className="text-6xl mb-4 text-center">
              {selectedSkill.icon}
            </div>
            <h3 className="text-2xl font-bold text-center mb-2 text-cyan-400">
              {selectedSkill.name}
            </h3>
            <div className="text-center text-cyan-400/80 mb-6">
              {selectedSkill.category}
            </div>
            
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Skill Level</span>
                <span className="font-semibold text-cyan-400">{selectedSkill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                <div 
                  className="h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-1000"
                  style={{ width: `${selectedSkill.level}%` }}
                />
              </div>
            </div>

            <p className="text-gray-300 text-center mb-6">
              {selectedSkill.description}
            </p>

            <button
              onClick={() => setSelectedSkill(null)}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 rounded-xl transition-colors duration-300"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}