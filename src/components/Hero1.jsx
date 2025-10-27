import { motion } from 'framer-motion';
import { HiDownload } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Hero1 = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto text-center"
      >
        {/* Greeting */}
        <motion.p
          variants={itemVariants}
          className="text-blue-500 dark:text-blue-400 text-lg mb-4"
        >
          Hi, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
        >
          Ganesh Kamble
        </motion.h1>

        {/* Title */}
        <motion.h2
          variants={itemVariants}
          className="text-2xl md:text-4xl font-semibold text-gray-700 dark:text-gray-300 mb-6"
        >
          Frontend Developer
        </motion.h2>

        {/* Bio */}
        <motion.p
          variants={itemVariants}
          className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto mb-8"
        >
          I'm Ganesh Kamble, a passionate Frontend Developer with expertise in creating beautiful mobile applications and responsive web experiences. My journey in technology is driven by curiosity and a desire to build impactful solutions. With hands-on experience in React, modern JavaScript, and styling frameworks like TailwindCSS, I specialize in turning ideas into elegant digital experiences that users love. I believe in writing clean, maintainable code and staying updated with the latest industry trends. My goal is to create applications that not only look great but also provide exceptional user experiences.
        </motion.p>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center space-x-6 mb-8"
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaGithub className="w-8 h-8" />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/-ganesh-kamble-"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaLinkedin className="w-8 h-8" />
          </motion.a>
          <motion.a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaTwitter className="w-8 h-8" />
          </motion.a>
        </motion.div>

        {/* CTA Button */}
        <motion.a
          variants={itemVariants}
          href="/Ganesh_Kamble_Resume.pdf"
          download="Ganesh_Kamble_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-2xl transition-shadow"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Download Resume</span>
          <HiDownload className="w-5 h-5" />
        </motion.a>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1,
            repeat: Infinity,
            repeatType: 'reverse',
            duration: 1,
          }}
          className="mt-16"
        >
          <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full mx-auto flex justify-center">
            <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero1;
