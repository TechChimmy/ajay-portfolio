"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSend, FiMail, FiLinkedin, FiGithub, FiMessageCircle, FiUser, FiCheck } from "react-icons/fi";
import { SiNextdotjs, SiTypescript, SiTailwindcss } from "react-icons/si";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSent(true);
    setIsSubmitting(false);
    
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setSent(false);
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const socialLinks = [
    {
      icon: <FiMail className="text-xl" />,
      label: "Email",
      href: "mailto:ajaaydeveloper@gmail.com",
      color: "hover:text-red-400",
      bgColor: "hover:bg-red-500/10"
    },
    {
      icon: <FiLinkedin className="text-xl" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ajaay-j-b6506a380",
      color: "hover:text-blue-400",
      bgColor: "hover:bg-blue-500/10"
    },
    {
      icon: <FiGithub className="text-xl" />,
      label: "GitHub",
      href: "https://github.com/Delta-devox",
      color: "hover:text-gray-300",
      bgColor: "hover:bg-gray-500/10"
    },
    {
      icon: <FiMessageCircle className="text-xl" />,
      label: "Message",
      href: "#contact",
      color: "hover:text-green-400",
      bgColor: "hover:bg-green-500/10"
    }
  ];

  const techStack = [
    { icon: <SiNextdotjs className="text-white" />, name: "Next.js" },
    { icon: <SiTypescript className="text-blue-500" />, name: "TypeScript" },
    { icon: <SiTailwindcss className="text-cyan-400" />, name: "Tailwind" },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-400 rounded-full blur-3xl"
        ></motion.div>
        <motion.div
          animate={{ 
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/3 right-1/3 w-24 h-24 bg-purple-500 rounded-full blur-3xl"
        ></motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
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
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center">
                <FiSend className="text-2xl text-white" />
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-2 border-2 border-cyan-400 rounded-2xl opacity-50"
              ></motion.div>
            </div>
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Let&apos;s Connect
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to bring your ideas to life? Let&apos;s discuss your next project and create something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl shadow-2xl p-8 relative overflow-hidden">
              {/* Animated Border */}
              <motion.div
                animate={{ 
                  backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 opacity-20"
                style={{ backgroundSize: "200% 200%" }}
              ></motion.div>
              
              <div className="relative bg-gray-900 rounded-xl p-6">
                <AnimatePresence mode="wait">
                  {!sent ? (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="flex gap-1">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                        <p className="text-cyan-300 font-mono text-sm">
                          contact_ajay.js
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                          {/* Name Field */}
                          <motion.div
                            whileFocus={{ scale: 1.02 }}
                            className="relative"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <FiUser className="text-cyan-400 text-sm" />
                              <label className="text-cyan-300 font-mono text-sm">
                                {`// your_name`}
                              </label>
                            </div>
                            <input
                              type="text"
                              name="name"
                              required
                              value={formData.name}
                              onChange={handleChange}
                              onFocus={() => setActiveField("name")}
                              onBlur={() => setActiveField(null)}
                              className={`w-full bg-black/40 border-2 rounded-lg p-4 font-mono text-white text-sm outline-none transition-all duration-300 ${
                                activeField === "name" 
                                  ? "border-cyan-400 shadow-lg shadow-cyan-400/20" 
                                  : "border-gray-600 hover:border-gray-500"
                              }`}
                              placeholder="Enter your name..."
                            />
                          </motion.div>

                          {/* Email Field */}
                          <motion.div
                            whileFocus={{ scale: 1.02 }}
                            className="relative"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <FiMail className="text-cyan-400 text-sm" />
                              <label className="text-cyan-300 font-mono text-sm">
                                {"// your_email"}
                              </label>
                            </div>
                            <input
                              type="email"
                              name="email"
                              required
                              value={formData.email}
                              onChange={handleChange}
                              onFocus={() => setActiveField("email")}
                              onBlur={() => setActiveField(null)}
                              className={`w-full bg-black/40 border-2 rounded-lg p-4 font-mono text-white text-sm outline-none transition-all duration-300 ${
                                activeField === "email" 
                                  ? "border-cyan-400 shadow-lg shadow-cyan-400/20" 
                                  : "border-gray-600 hover:border-gray-500"
                              }`}
                              placeholder="your.email@example.com"
                            />
                          </motion.div>

                          {/* Message Field */}
                          <motion.div
                            whileFocus={{ scale: 1.02 }}
                            className="relative"
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <FiMessageCircle className="text-cyan-400 text-sm" />
                              <label className="text-cyan-300 font-mono text-sm">
                                {`// your_message`}
                              </label>
                            </div>
                            <textarea
                              name="message"
                              required
                              value={formData.message}
                              onChange={handleChange}
                              onFocus={() => setActiveField("message")}
                              onBlur={() => setActiveField(null)}
                              rows={5}
                              className={`w-full bg-black/40 border-2 rounded-lg p-4 font-mono text-white text-sm outline-none resize-none transition-all duration-300 ${
                                activeField === "message" 
                                  ? "border-cyan-400 shadow-lg shadow-cyan-400/20" 
                                  : "border-gray-600 hover:border-gray-500"
                              }`}
                              placeholder="Tell me about your project..."
                            />
                          </motion.div>
                        </div>

                        <motion.button
                          type="submit"
                          disabled={isSubmitting}
                          whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                          whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                          className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-semibold text-white transition-all ${
                            isSubmitting
                              ? "bg-gray-600 cursor-not-allowed"
                              : "bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-2xl hover:shadow-cyan-400/30"
                          }`}
                        >
                          {isSubmitting ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                              />
                              Transmitting...
                            </>
                          ) : (
                            <>
                              <FiSend className="text-lg" />
                              Launch Message
                            </>
                          )}
                        </motion.button>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex flex-col items-center justify-center text-center space-y-6 py-12"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.2 }}
                        className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center"
                      >
                        <FiCheck className="text-2xl text-white" />
                      </motion.div>
                      <div>
                        <h3 className="text-2xl font-bold text-green-400 mb-2">
                          Message Received!
                        </h3>
                        <p className="text-gray-400 font-mono text-sm">
                          {`// Signal successfully transmitted to command center`}
                        </p>
                        <p className="text-gray-500 text-sm mt-2">
                          I&apos;ll get back to you within 24 hours
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Side Panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Quick Connect */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 shadow-xl">
              <h3 className="text-2xl font-bold text-cyan-400 mb-6 text-center">
                Quick Connect
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : "_self"}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : ""}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex flex-col items-center gap-3 p-4 rounded-xl bg-gray-800 border border-gray-700 transition-all duration-300 ${link.bgColor} ${link.color}`}
                  >
                    {link.icon}
                    <span className="font-semibold text-sm">{link.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 shadow-xl">
              <h3 className="text-2xl font-bold text-cyan-400 mb-6 text-center">
                Preferred Stack
              </h3>
              <div className="flex justify-center gap-6">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="text-3xl">{tech.icon}</div>
                    <span className="text-gray-400 text-sm">{tech.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Response Time */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl p-6 border border-cyan-400/30 text-center"
            >
              <div className="text-cyan-400 font-bold text-lg mb-2">🚀 Fast Response</div>
              <div className="text-gray-300 text-sm">Typically replies within 2-4 hours</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}