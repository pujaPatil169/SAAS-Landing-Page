import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Zap, Globe } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Brain,
      title: 'Neural Processing',
      description: 'Advanced AI consciousness patterns that adapt to your thought processes'
    },
    {
      icon: Zap,
      title: 'Quantum Interface',
      description: 'Instantaneous data transmission through quantum entanglement protocols'
    },
    {
      icon: Globe,
      title: 'Global Network',
      description: 'Connected consciousness across the planetary neural web'
    }
  ];
  
  return (
    <section id="features" className="py-20 bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-thin text-center text-white mb-16 tracking-widest"
        >
          CAPABILITIES
        </motion.h2>
        
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(244, 208, 63, 0.1)'
              }}
              className="text-center p-8 bg-slate-700/50 backdrop-blur border border-slate-600 hover:border-yellow-400/50 transition-all duration-300"
            >
              <feature.icon className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
              <h3 className="text-2xl font-light text-white mb-4 tracking-wide">
                {feature.title}
              </h3>
              <p className="text-slate-300 font-light leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
