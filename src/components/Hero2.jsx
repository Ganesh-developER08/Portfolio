import { motion } from 'framer-motion';
import { HiDownload, HiCode, HiDeviceMobile } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Hero2 = () => {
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column - Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          {/* Greeting with animated icons */}
          <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start mb-6">
            <motion.div variants={iconVariants} className="mr-4">
              <HiCode className="w-8 h-8 text-blue-500" />
            </motion.div>
            <motion.div variants={iconVariants} className="mr-4">
              <HiDeviceMobile className="w-8 h-8 text-purple-500" />
            </motion.div>
            <p className="text-blue-500 dark:text-blue-400 text-lg font-medium">
              Hi, I'm
            </p>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight"
          >
            Ganesh Kamble
          </motion.h1>

          {/* Title with animated underline */}
          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="text-3xl md:text-5xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
              Android Developer
            </h2>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
            />
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={itemVariants}
            className="text-gray-600 dark:text-gray-400 text-xl max-w-2xl mb-8 leading-relaxed"
          >
            Passionate about crafting beautiful Android applications and responsive web applications with modern
            technologies. I turn ideas into elegant digital experiences.
          </motion.p>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:justify-start space-x-6 mb-8"
          >
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              whileHover={{ scale: 1.3, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaGithub className="w-10 h-10" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/-ganesh-kamble-"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              whileHover={{ scale: 1.3, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaLinkedin className="w-10 h-10" />
            </motion.a>
            <motion.a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              whileHover={{ scale: 1.3, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaTwitter className="w-10 h-10" />
            </motion.a>
          </motion.div>

          {/* CTA Button */}
          <motion.a
            variants={itemVariants}
            href="/resume.pdf"
            download
            className="inline-flex items-center space-x-3 px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:shadow-2xl transition-all duration-300 text-lg"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Download Resume</span>
            <HiDownload className="w-6 h-6" />
          </motion.a>
        </motion.div>

        {/* Right Column - Visual Element */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative"
        >
          <div className="relative w-full h-96 lg:h-[500px]">
            {/* Animated background shapes */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl"
            />
            
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-2xl"
            />

            {/* Central content area */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="text-center"
              >
                <div className="text-8xl mb-4">🚀</div>
                <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
                  Building Amazing Apps
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 1.5,
          repeat: Infinity,
          repeatType: 'reverse',
          duration: 1.5,
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-8 h-12 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-2 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero2;
