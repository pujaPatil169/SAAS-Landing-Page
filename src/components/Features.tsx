// "use client"

// import { motion } from "framer-motion"
// import { 
//   Zap, 
//   BarChart3, 
//   DollarSign, 
//   Layers, 
//   TrendingUp, 
//   Globe,
//   LucideIcon
// } from "lucide-react"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { features } from "@/data/content"

// const iconMap: Record<string, LucideIcon> = {
//   Zap,
//   BarChart3,
//   DollarSign,
//   Layers,
//   TrendingUp,
//   Globe,
// }

// const Features = () => {
//   return (
//     <section id="features" className="py-24 relative overflow-hidden">
//       {/* Background Effects */}
//       <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <motion.div
//             initial={{ opacity: 0, scale: 0.8 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.5 }}
//             viewport={{ once: true }}
//             className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-surface border border-accent/20 mb-6"
//           >
//             <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
//             <span className="text-sm font-medium">Powerful Features</span>
//           </motion.div>

//           <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
//             Everything you need to
//             <br />
//             <span className="gradient-text">dominate your market</span>
//           </h2>
          
//           <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
//             Our AI-powered platform combines cutting-edge technology with intuitive design 
//             to deliver unprecedented results for your advertising campaigns.
//           </p>
//         </motion.div>

//         {/* Features Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {features.map((feature, index) => {
//             const IconComponent = iconMap[feature.icon]
            
//             return (
//               <motion.div
//                 key={feature.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ 
//                   duration: 0.6, 
//                   delay: index * 0.1 
//                 }}
//                 viewport={{ once: true }}
//                 whileHover={{ 
//                   scale: 1.05,
//                   rotateX: 5,
//                   rotateY: 5,
//                   transition: { duration: 0.3 }
//                 }}
//                 className="group"
//                 style={{ transformStyle: "preserve-3d" }}
//               >
//                 <Card variant="glass" className="h-full card-3d neon-border border-white/10 hover:border-primary/30 transition-all duration-300 hover:shadow-glow backdrop-blur-xl">
//                   <CardHeader className="space-y-4">
//                     <motion.div
//                       whileHover={{ rotate: 360 }}
//                       transition={{ duration: 0.5 }}
//                       className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg group-hover:shadow-glow transition-all duration-300"
//                     >
//                       <IconComponent className="w-7 h-7 text-white" />
//                     </motion.div>
                    
//                     <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors duration-300">
//                       {feature.title}
//                     </CardTitle>
//                   </CardHeader>
                  
//                   <CardContent>
//                     <p className="text-muted-foreground leading-relaxed">
//                       {feature.description}
//                     </p>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             )
//           })}
//         </div>

//         {/* Bottom CTA */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.8 }}
//           viewport={{ once: true }}
//           className="text-center mt-16"
//         >
//           <div className="glass-card p-8 max-w-4xl mx-auto">
//             <h3 className="font-display text-2xl font-bold mb-4">
//               Ready to transform your advertising strategy?
//             </h3>
//             <p className="text-muted-foreground mb-6">
//               Join thousands of brands already using ADmyBRAND to optimize their campaigns.
//             </p>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="btn-gradient px-8 py-3 rounded-xl font-semibold text-white shadow-lg hover:shadow-glow transition-all duration-300"
//             >
//               Start Free Trial
//             </motion.button>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   )
// }

// export default Features



import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  BarChart3, 
  DollarSign, 
  Layers, 
  TrendingUp, 
  Globe,
  Brain,
  Shield,
  Rocket
} from 'lucide-react';

const FeaturesFuturistic = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analytics",
      description: "Advanced machine learning algorithms analyze millions of data points to optimize your advertising campaigns in real-time, delivering unprecedented ROI.",
      color: "from-purple-500 to-purple-700",
      glowColor: "purple",
      metric: "300% ROI Increase"
    },
    {
      icon: Zap,
      title: "Lightning Fast Processing",
      description: "Process terabytes of advertising data in milliseconds with our quantum-inspired computing infrastructure, giving you instant insights.",
      color: "from-yellow-400 to-orange-500",
      glowColor: "yellow",
      metric: "< 10ms Response Time"
    },
    {
      icon: BarChart3,
      title: "Predictive Intelligence",
      description: "Forecast market trends and consumer behavior with 95% accuracy using our proprietary neural networks and big data analytics.",
      color: "from-blue-500 to-cyan-500",
      glowColor: "blue",
      metric: "95% Accuracy Rate"
    },
    {
      icon: DollarSign,
      title: "Revenue Optimization",
      description: "Maximize your advertising spend with intelligent budget allocation and automated bidding strategies that adapt to market conditions.",
      color: "from-green-500 to-emerald-500",
      glowColor: "green",
      metric: "250% Revenue Growth"
    },
    {
      icon: Layers,
      title: "Multi-Channel Integration",
      description: "Seamlessly connect and manage campaigns across all digital platforms with our unified API and advanced automation tools.",
      color: "from-indigo-500 to-purple-500",
      glowColor: "indigo",
      metric: "50+ Integrations"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Deploy campaigns worldwide with localized targeting, currency support, and compliance management across 150+ countries.",
      color: "from-pink-500 to-rose-500",
      glowColor: "pink",
      metric: "150+ Countries"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level encryption, GDPR compliance, and real-time threat detection protect your data and campaigns 24/7.",
      color: "from-red-500 to-pink-500",
      glowColor: "red",
      metric: "99.99% Uptime"
    },
    {
      icon: TrendingUp,
      title: "Performance Tracking",
      description: "Real-time dashboards with customizable KPIs, automated reporting, and predictive performance modeling.",
      color: "from-teal-500 to-blue-500",
      glowColor: "teal",
      metric: "Real-time Analytics"
    },
    {
      icon: Rocket,
      title: "Rapid Deployment",
      description: "Launch campaigns in minutes with our no-code interface, pre-built templates, and intelligent campaign suggestions.",
      color: "from-orange-500 to-red-500",
      glowColor: "orange",
      metric: "5min Setup Time"
    }
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <section id="features" className="relative min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black overflow-hidden py-24">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        
        {/* Dynamic Light Orbs */}
        <motion.div
          className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * 0.02,
            y: mousePosition.y * 0.02,
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{
            left: '10%',
            top: '20%',
          }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            x: -mousePosition.x * 0.015,
            y: -mousePosition.y * 0.015,
            scale: [1.2, 1, 1.2],
          }}
          transition={{ duration: 6, repeat: Infinity }}
          style={{
            right: '10%',
            bottom: '20%',
          }}
        />

        {/* Floating Elements */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-8"
          >
            <motion.div
              className="w-3 h-3 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-white font-medium">Next-Gen Features</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-6xl font-black text-white mb-6 leading-tight"
          >
            Engineered to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
              Dominate
            </span>
            <br />Your Market
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
          >
            Revolutionary AI-powered advertising platform that combines quantum computing speeds 
            with machine learning precision to deliver unmatched campaign performance.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            const isActive = index === activeFeature;
            
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: 5,
                  z: 50
                }}
                onHoverStart={() => setActiveFeature(index)}
                className="group relative"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Glowing Background */}
                <motion.div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.color} opacity-0 blur-xl transition-opacity duration-500`}
                  animate={{
                    opacity: isActive ? 0.15 : 0,
                  }}
                />

                {/* Card */}
                <div className="relative h-full rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 p-8 overflow-hidden transition-all duration-500 group-hover:border-white/20 group-hover:bg-white/10">
                  
                  {/* Animated Border Effect */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl"
                    style={{
                      background: `linear-gradient(45deg, transparent, ${feature.color.includes('purple') ? 'rgba(168, 85, 247, 0.1)' : 
                        feature.color.includes('yellow') ? 'rgba(251, 191, 36, 0.1)' :
                        feature.color.includes('blue') ? 'rgba(59, 130, 246, 0.1)' :
                        feature.color.includes('green') ? 'rgba(34, 197, 94, 0.1)' :
                        feature.color.includes('indigo') ? 'rgba(99, 102, 241, 0.1)' :
                        feature.color.includes('pink') ? 'rgba(236, 72, 153, 0.1)' :
                        feature.color.includes('red') ? 'rgba(239, 68, 68, 0.1)' :
                        feature.color.includes('teal') ? 'rgba(20, 184, 166, 0.1)' :
                        'rgba(249, 115, 22, 0.1)'}, transparent)`,
                    }}
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatType: 'reverse',
                    }}
                  />

                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} p-4 mb-6 shadow-2xl`}
                    style={{
                      boxShadow: isActive ? `0 20px 40px -12px rgba(168, 85, 247, 0.4)` : '0 10px 25px -12px rgba(0, 0, 0, 0.25)',
                    }}
                  >
                    <IconComponent className="w-full h-full text-white" />
                  </motion.div>

                  {/* Content */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 transition-all duration-300">
                        {feature.title}
                      </h3>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-gray-300"
                      >
                        {feature.metric}
                      </motion.div>
                    </div>

                    <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                      {feature.description}
                    </p>

                    {/* Progress Bar */}
                    <motion.div
                      className="w-full h-1 bg-white/10 rounded-full overflow-hidden"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    >
                      <motion.div
                        className={`h-full bg-gradient-to-r ${feature.color} rounded-full`}
                        animate={{
                          x: isActive ? ['0%', '100%', '0%'] : '0%',
                        }}
                        transition={{
                          duration: 2,
                          repeat: isActive ? Infinity : 0,
                          repeatType: 'loop',
                        }}
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="relative bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-12 max-w-4xl mx-auto overflow-hidden">
            {/* Background Animation */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-blue-500/10"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            <div className="relative z-10">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-3xl font-black text-white mb-4"
              >
                Ready to Transform Your Advertising?
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="text-gray-300 mb-8 text-lg"
              >
                Join thousands of brands already using ADmyBRAND to revolutionize their campaigns
              </motion.p>
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ delay: 1.2 }}
                className="bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-4 rounded-2xl font-bold text-white shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300"
              >
                <div className="flex items-center gap-2">
                  <Rocket className="w-5 h-5" />
                  Start Free Trial
                </div>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesFuturistic;