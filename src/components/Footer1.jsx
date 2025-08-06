import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="py-12 bg-slate-900 border-t border-slate-700">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-thin text-white mb-6 tracking-widest">
              CONSCIOUSNESS
            </h3>
            <p className="text-slate-400 font-light leading-relaxed">
              Bridging the gap between human consciousness and artificial intelligence 
              through revolutionary interface design.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-light text-white mb-4 tracking-wide">
              Neural Links
            </h4>
            <ul className="space-y-2">
              {['Features', 'Experience', 'Documentation', 'Support'].map((link) => (
                <li key={link}>
                  <motion.a
                    whileHover={{ color: '#F4D03F' }}
                    href="#"
                    className="text-slate-400 hover:text-yellow-400 transition-colors font-light"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-light text-white mb-4 tracking-wide">
              Consciousness Protocol
            </h4>
            <p className="text-slate-400 font-light leading-relaxed">
              © 2024 The Consciousness Collective. All rights reserved in the neural web.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
