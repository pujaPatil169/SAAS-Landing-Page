import React from 'react';
import { motion } from 'framer-motion';

const Navigation = () => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 2 }}
      className="fixed top-0 left-0 right-0 z-50 p-6"
    >
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-thin text-white tracking-widest"
        >
          CONSCIOUSNESS
        </motion.div>
        
        <div className="flex space-x-8">
          {['Features', 'Pricing', 'Testimonials', 'Contact'].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ scale: 1.1, color: '#F4D03F' }}
              className="text-white font-light tracking-wide cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                const targetId = item.toLowerCase();
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                  const yOffset = -80; // Adjust based on navbar height
                  const y = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
                  window.scrollTo({ top: y, behavior: 'smooth' });
                }
              }}
            >
              {item}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
