import { motion } from 'framer-motion';
import { HiDownload, HiSparkles, HiLightningBolt } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter, FaAndroid } from 'react-icons/fa';

const Hero3 = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-20, 20, -20],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            x: [0, 150, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-1/2 left-1/4 w-24 h-24 bg-pink-500/10 rounded-full blur-lg"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto text-center relative z-10"
      >
        {/* Floating Icons */}
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="absolute -top-10 left-1/2 transform -translate-x-1/2"
        >
          <HiSparkles className="w-8 h-8 text-yellow-500" />
        </motion.div>

        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="absolute top-40 left-10"
        >
          <FaAndroid className="w-8 h-8 text-green-500" />
        </motion.div>

        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="absolute top-32 right-20"
        >
          <HiLightningBolt className="w-6 h-6 text-blue-500" />
        </motion.div>


        {/* Greeting */}
        <motion.p
          variants={itemVariants}
          className="text-blue-500 dark:text-blue-400 text-xl mb-4 font-medium"
        >
          Hi there! I'm
        </motion.p>

        {/* Name with special effects */}
        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-8xl font-black mb-6 relative"
        >
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Ganesh Kamble
          </span>
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent blur-sm"
          >
            Ganesh Kamble
          </motion.div>
        </motion.h1>

        {/* Title */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-700 dark:text-gray-300 mb-4">
            Android Developer
          </h2>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-transparent rounded-full"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <div className="w-16 h-1 bg-gradient-to-l from-purple-500 to-transparent rounded-full"></div>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.p
          variants={itemVariants}
          className="text-gray-600 dark:text-gray-400 text-xl max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Passionate about crafting beautiful Android applications and responsive web applications with modern
          technologies. I turn ideas into elegant digital experiences.
        </motion.p>

        {/* Social Links with special hover effects */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center space-x-8 mb-12"
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative"
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="p-4 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 group-hover:from-blue-500 group-hover:to-purple-500 transition-all duration-300">
              <FaGithub className="w-8 h-8 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileHover={{ opacity: 1, scale: 1 }}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center"
            >
              <span className="text-white text-xs font-bold">!</span>
            </motion.div>
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/-ganesh-kamble-"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative"
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="p-4 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 group-hover:from-blue-500 group-hover:to-purple-500 transition-all duration-300">
              <FaLinkedin className="w-8 h-8 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors" />
            </div>
          </motion.a>

          <motion.a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative"
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="p-4 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 group-hover:from-blue-500 group-hover:to-purple-500 transition-all duration-300">
              <FaTwitter className="w-8 h-8 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors" />
            </div>
          </motion.a>
        </motion.div>

        {/* CTA Button with special effects */}
        <motion.div variants={itemVariants} className="relative inline-block">
          <motion.a
            href="/resume.pdf"
            download
            className="group relative inline-flex items-center space-x-3 px-12 py-5 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-full text-lg overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
            <span className="relative z-10">Download Resume</span>
            <HiDownload className="w-6 h-6 relative z-10" />
          </motion.a>
          
          {/* Floating particles around button */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -20, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute w-2 h-2 bg-blue-400 rounded-full"
              style={{
                left: `${20 + i * 10}%`,
                top: `${-10 + (i % 2) * 20}px`,
              }}
            />
          ))}
        </motion.div>

        {/* Bottom decorative element */}
        <motion.div
          variants={itemVariants}
          className="mt-16"
        >
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="w-3 h-3 bg-pink-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero3;
