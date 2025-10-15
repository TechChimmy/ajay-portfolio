'use client';

import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-center items-center min-h-screen text-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-950 text-white"
    >
      {/* Animated Gradient Blob Background */}
      <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="z-10"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          Hi, I’m{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            Ajaay J
          </span>{' '}
          👋
        </h1>

        <TypeAnimation
          sequence={[
            'Full Stack Developer 💻',
            1500,
            '3D Web Enthusiast 🌐',
            1500,
            'UI/UX Crafter 🎨',
            1500,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
          className="text-xl md:text-2xl text-gray-400"
        />

        <p className="mt-6 max-w-xl text-gray-400 mx-auto leading-relaxed">
          Passionate about building seamless, interactive, and high-performing
          web applications that merge design and logic beautifully.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex gap-4 justify-center">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg hover:shadow-cyan-400/30 transition"
          >
            View My Work
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/ajaay-j-b6506a380"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-full border border-gray-600 hover:border-cyan-400 text-gray-300 hover:text-white flex items-center gap-2 transition"
          >
            <FaLinkedin className="text-cyan-400" /> Connect
          </motion.a>
        </div>

        {/* Socials */}
        <div className="mt-10 flex gap-6 justify-center text-2xl text-gray-400">
          <motion.a
            href="https://github.com/Delta-devox"
            whileHover={{ scale: 1.2, color: '#22d3ee' }}
          >
            <FaGithub />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/ajaay-j-b6506a380"
            whileHover={{ scale: 1.2, color: '#22d3ee' }}
          >
            <FaLinkedin />
          </motion.a>
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.6, y: 0 }}
        transition={{
          duration: 1,
          delay: 1.5,
          repeat: Infinity,
          repeatType: 'mirror',
        }}
        className="absolute bottom-10 text-gray-500 text-sm"
      >
        Scroll Down ↓
      </motion.div>
    </section>
  );
}
