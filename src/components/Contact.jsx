import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactInfo = [
    {
      icon: <HiMail className="w-6 h-6" />,
      title: 'Email',
      value: 'ganeshkamble892000@gmail.com',
      link: 'mailto:ganeshkamble892000@gmail.com',
    },
    {
      icon: <HiPhone className="w-6 h-6" />,
      title: 'Phone',
      value: '8788744339',
      link: 'tel:+918788744339',
    },
    {
      icon: <HiLocationMarker className="w-6 h-6" />,
      title: 'Location',
      value: 'Ahilyanagar Maharashtra, India',
      link: '#',
    },
  ];

  const socialLinks = [
    { icon: <FaGithub className="w-6 h-6" />, link: 'https://github.com', name: 'GitHub' },
    { icon: <FaLinkedin className="w-6 h-6" />, link: 'https://linkedin.com', name: 'LinkedIn' },
    { icon: <FaTwitter className="w-6 h-6" />, link: 'https://twitter.com', name: 'Twitter' },
  ];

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

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-black"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="max-w-7xl mx-auto"
      >

        {/* Contact Information */}
        <motion.div variants={itemVariants} className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            Contact Information
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>

          {/* Contact Cards */}
          <div className="space-y-4 mb-8">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                className="flex items-center space-x-4 p-4 glass-light dark:glass rounded-lg hover:scale-105 transition-transform"
                whileHover={{ x: 5 }}
              >
                <div className="text-blue-500 dark:text-blue-400">{info.icon}</div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{info.title}</p>
                  <p className="text-gray-900 dark:text-white font-medium">{info.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Social Links */}
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Follow Me
            </h4>
            <div className="flex justify-center space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass-light dark:glass rounded-lg text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;

