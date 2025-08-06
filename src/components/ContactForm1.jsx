import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-slate-800">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-thin text-center text-white mb-16 tracking-widest"
        >
          CONNECT
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-light text-white mb-8 tracking-wide">
              Begin Transmission
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Neural Identity"
                  className="w-full p-4 bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-colors font-light tracking-wide"
                />
              </motion.div>
              
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Quantum Address"
                  className="w-full p-4 bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-colors font-light tracking-wide"
                />
              </motion.div>
              
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Consciousness Stream"
                  rows="4"
                  className="w-full p-4 bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-colors font-light tracking-wide resize-none"
                />
              </motion.div>
              
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 20px rgba(244, 208, 63, 0.5)'
                }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full py-4 bg-transparent border-2 border-yellow-400 text-yellow-400 font-light tracking-widest hover:bg-yellow-400 hover:text-slate-900 transition-all duration-300"
              >
                INITIATE CONNECTION
              </motion.button>
            </form>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-light text-white mb-8 tracking-wide">
              Neural Coordinates
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Mail className="w-6 h-6 text-yellow-400" />
                <span className="text-slate-300 font-light">consciousness@neural.net</span>
              </div>
              
              <div className="flex items-center space-x-4">
                <Phone className="w-6 h-6 text-yellow-400" />
                <span className="text-slate-300 font-light">+1 (555) NEURAL</span>
              </div>
              
              <div className="flex items-center space-x-4">
                <MapPin className="w-6 h-6 text-yellow-400" />
                <span className="text-slate-300 font-light">Digital Realm, Cyberspace</span>
              </div>
            </div>
            
            <div className="mt-12 p-6 bg-slate-700/30 border border-slate-600">
              <p className="text-slate-300 font-light leading-relaxed">
                "In the convergence of minds and machines, we find not the end of humanity, 
                but its transcendence into something greater."
              </p>
              <p className="text-yellow-400 mt-4 font-light tracking-wide">
                — The Consciousness Collective
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
