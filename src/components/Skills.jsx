import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  SiAndroid,
  SiFlutter,
  SiPython,
  SiOracle,
  SiMysql,
  SiReact,
  SiNodedotjs,
  SiGithub,
} from 'react-icons/si';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skills = [
    {
      name: 'Android',
      icon: <SiAndroid className="w-16 h-16" />,
      color: 'text-green-500',
    },
    {
      name: 'Flutter',
      icon: <SiFlutter className="w-16 h-16" />,
      color: 'text-blue-400',
    },
    {
      name: 'Python',
      icon: <SiPython className="w-16 h-16" />,
      color: 'text-yellow-500',
    },
    {
      name: 'Java',
      icon: <SiOracle className="w-16 h-16" />,
      color: 'text-orange-500',
    },
    {
      name: 'MySQL',
      icon: <SiMysql className="w-16 h-16" />,
      color: 'text-blue-600',
    },
    {
      name: 'React JS',
      icon: <SiReact className="w-16 h-16" />,
      color: 'text-cyan-400',
    },
    {
      name: 'Node.js',
      icon: <SiNodedotjs className="w-16 h-16" />,
      color: 'text-green-600',
    },
    {
      name: 'GitHub',
      icon: <SiGithub className="w-16 h-16" />,
      color: 'text-gray-800 dark:text-gray-200',
    },
  ];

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
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-black"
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
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Technologies I've been working with recently
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
              whileHover={{ scale: 1.05 }}
            >
              <div className="glass-light dark:glass p-6 rounded-2xl text-center transition-all duration-300 hover:shadow-2xl">
                {/* Icon */}
                <motion.div
                  className={`${skill.color} mb-4 flex justify-center`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {skill.icon}
                </motion.div>

                {/* Skill Name */}
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {skill.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;

