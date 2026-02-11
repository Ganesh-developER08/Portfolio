import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiCode, HiLightningBolt, HiHeart } from 'react-icons/hi';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 },
    },
  };

  const highlights = [
    {
      icon: <HiLightningBolt className="w-8 h-8" />,
      title: 'Innovative',
      description: 'Creating cutting-edge mobile solutions',
    },
    {
      icon: <HiCode className="w-8 h-8" />,
      title: 'Fast Learner',
      description: 'Quick to adapt to new technologies',
    },
    {
      icon: <HiHeart className="w-8 h-8" />,
      title: 'Passionate',
      description: 'Love what I do, do what I love',
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="max-w-7xl mx-auto"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image/Graphic */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl transform rotate-6"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-black rounded-2xl overflow-hidden h-full flex items-center justify-center p-8">
                {/* Coding Illustration */}
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  {/* Code Window */}
                  <div className="w-full bg-gray-800 dark:bg-gray-900 rounded-lg shadow-2xl border border-gray-700">
                    {/* Window Header */}
                    <div className="flex items-center justify-between px-4 py-2 bg-gray-700 dark:bg-gray-800 rounded-t-lg border-b border-gray-600">
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <span className="text-gray-400 text-xs font-mono">App.jsx</span>
                    </div>
                    {/* Code Content */}
                    <div className="p-4 font-mono text-sm space-y-2">
                      <div className="flex">
                        <span className="text-gray-500 mr-3">1</span>
                        <span className="text-purple-400">import</span>
                        <span className="text-white ml-1">React</span>
                        <span className="text-purple-400 ml-1">from</span>
                        <span className="text-green-400 ml-1">'react'</span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 mr-3">2</span>
                        <span className="text-gray-600">//</span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 mr-3">3</span>
                        <span className="text-purple-400">const</span>
                        <span className="text-blue-400 ml-1">Developer</span>
                        <span className="text-white ml-1">=</span>
                        <span className="text-yellow-400 ml-1">()</span>
                        <span className="text-purple-400 ml-1">=&gt;</span>
                        <span className="text-yellow-400 ml-1">{"{"}</span>
                      </div>
                      <div className="flex ml-4">
                        <span className="text-gray-500 mr-3">4</span>
                        <span className="text-purple-400">return</span>
                        <span className="text-white ml-1">(</span>
                      </div>
                      <div className="flex ml-8">
                        <span className="text-gray-500 mr-3">5</span>
                        <span className="text-gray-400">&lt;</span>
                        <span className="text-blue-400">div</span>
                        <span className="text-gray-400">&gt;</span>
                      </div>
                      <div className="flex ml-12">
                        <span className="text-gray-500 mr-3">6</span>
                        <span className="text-green-400">"Hello World!"</span>
                      </div>
                      <div className="flex ml-8">
                        <span className="text-gray-500 mr-3">7</span>
                        <span className="text-gray-400">&lt;/</span>
                        <span className="text-blue-400">div</span>
                        <span className="text-gray-400">&gt;</span>
                      </div>
                      <div className="flex ml-4">
                        <span className="text-gray-500 mr-3">8</span>
                        <span className="text-white">)</span>
                      </div>
                      <div className="flex">
                        <span className="text-gray-500 mr-3">9</span>
                        <span className="text-yellow-400">{"}"}</span>
                      </div>
                    </div>
                  </div>
                  {/* Name Badge */}
                  <div className="mt-6 text-center">
                    <p className="text-2xl font-bold text-white mb-1">
                      Ganesh Kamble
                    </p>
                    <p className="text-blue-400 font-semibold">Android Developer</p>
                  </div>
                  {/* Floating Icons */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-4 right-4 w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center backdrop-blur-sm border border-green-500/30"
                  >
                    <span className="text-2xl">⚛️</span>
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                    className="absolute bottom-4 left-4 w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center backdrop-blur-sm border border-blue-500/30"
                  >
                    <span className="text-2xl">📱</span>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Android Developer with a Passion for Mobile & Web
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              I'm Ganesh Kamble, a passionate Android Developer with expertise in creating 
              beautiful mobile applications and responsive web experiences. My journey in 
              technology is driven by curiosity and a desire to build impactful solutions.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              With hands-on experience in Android development, React, and modern web 
              technologies, I specialize in turning ideas into elegant digital experiences 
              that users love.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              I believe in writing clean, maintainable code and staying updated with the 
              latest industry trends. My goal is to create applications that not only look 
              great but also provide exceptional user experiences.
            </p>

            {/* Tech Stack */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Tech Stack I Work With:
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Android', 'Flutter', 'Python', 'Java', 'MySQL', 'React JS', 'Node.js'].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlights */}
        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-8 mt-16"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass dark:glass p-6 rounded-xl text-center hover:scale-105 transition-transform"
              whileHover={{ y: -5 }}
            >
              <div className="text-blue-500 dark:text-blue-400 mb-4 flex justify-center">
                {item.icon}
              </div>
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {item.title}
              </h4>
              <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;

