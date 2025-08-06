// "use client"

// import { motion } from "framer-motion"
// import { Check, Star, Zap } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader } from "@/components/ui/card"
// import { pricingPlans } from "@/data/content"
// import { cn } from "@/lib/utils"

// const Pricing = () => {
//   return (
//     <section id="pricing" className="py-24 relative overflow-hidden">
//       {/* Background Effects */}
//       <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/30 to-background" />
      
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
//             className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-surface border border-secondary/20 mb-6"
//           >
//             <Star className="w-4 h-4 text-secondary" />
//             <span className="text-sm font-medium">Simple Pricing</span>
//           </motion.div>

//           <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
//             Choose your
//             <span className="gradient-text"> growth plan</span>
//           </h2>
          
//           <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
//             Start free and scale as you grow. No hidden fees, no setup costs. 
//             Cancel anytime with our flexible pricing model.
//           </p>
//         </motion.div>

//         {/* Pricing Cards */}
//         <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//           {pricingPlans.map((plan, index) => (
//             <motion.div
//               key={plan.name}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ 
//                 duration: 0.6, 
//                 delay: index * 0.2 
//               }}
//               viewport={{ once: true }}
//               whileHover={{ 
//                 scale: plan.highlighted ? 1.02 : 1.05,
//                 rotateY: 3,
//                 transition: { duration: 0.3 }
//               }}
//               className={cn(
//                 "relative",
//                 plan.highlighted && "md:-mt-8"
//               )}
//               style={{ transformStyle: "preserve-3d" }}
//             >
//               {/* Popular Badge */}
//               {plan.highlighted && (
//                 <motion.div
//                   initial={{ opacity: 0, scale: 0.8 }}
//                   whileInView={{ opacity: 1, scale: 1 }}
//                   transition={{ delay: index * 0.2 + 0.3 }}
//                   viewport={{ once: true }}
//                   className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
//                 >
//                   <div className="bg-gradient-accent px-6 py-2 rounded-full text-sm font-semibold text-white shadow-lg">
//                     Most Popular
//                   </div>
//                 </motion.div>
//               )}

//               <Card 
//                 variant={plan.highlighted ? "premium" : "glass"}
//                 className={cn(
//                   "h-full relative overflow-hidden border-2 transition-all duration-300 card-3d neon-border backdrop-blur-xl",
//                   plan.highlighted 
//                     ? "border-primary/30 shadow-glow bg-surface/90" 
//                     : "border-white/10 hover:border-primary/20 bg-surface/80"
//                 )}
//               >
//                 {/* Glow effect for highlighted plan */}
//                 {plan.highlighted && (
//                   <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
//                 )}

//                 <CardHeader className="relative z-10 text-center pb-8">
//                   <div className="space-y-2">
//                     <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
//                     <p className="text-muted-foreground">{plan.description}</p>
//                   </div>
                  
//                   <div className="pt-6">
//                     <div className="flex items-center justify-center">
//                       {typeof plan.price === 'number' ? (
//                         <>
//                           <span className="text-4xl font-bold">${plan.price}</span>
//                           <span className="text-muted-foreground ml-2">/{plan.period}</span>
//                         </>
//                       ) : (
//                         <span className="text-4xl font-bold">{plan.price}</span>
//                       )}
//                     </div>
//                   </div>
//                 </CardHeader>

//                 <CardContent className="relative z-10 space-y-6">
//                   {/* Features List */}
//                   <div className="space-y-4">
//                     {plan.features.map((feature, featureIndex) => (
//                       <motion.div
//                         key={featureIndex}
//                         initial={{ opacity: 0, x: -20 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         transition={{ 
//                           delay: index * 0.2 + featureIndex * 0.1 
//                         }}
//                         viewport={{ once: true }}
//                         className="flex items-center gap-3"
//                       >
//                         <div className={cn(
//                           "flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center",
//                           plan.highlighted 
//                             ? "bg-gradient-accent" 
//                             : "bg-primary/20"
//                         )}>
//                           <Check className="w-3 h-3 text-white" />
//                         </div>
//                         <span className="text-sm">{feature}</span>
//                       </motion.div>
//                     ))}
//                   </div>

//                   {/* CTA Button */}
//                   <div className="pt-6">
//                     <Button
//                       variant={plan.highlighted ? "premium" : "outline"}
//                       size="lg"
//                       className="w-full group"
//                     >
//                       {plan.highlighted && <Zap className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />}
//                       {plan.name === "Enterprise" ? "Contact Sales" : "Start Free Trial"}
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           ))}
//         </div>

//         {/* Bottom Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.8 }}
//           viewport={{ once: true }}
//           className="text-center mt-16"
//         >
//           <p className="text-muted-foreground mb-6">
//             All plans include 24/7 support, free setup, and a 30-day money-back guarantee
//           </p>
//           <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
//             <div className="flex items-center gap-2">
//               <Check className="w-4 h-4 text-accent" />
//               <span>No setup fees</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <Check className="w-4 h-4 text-accent" />
//               <span>Cancel anytime</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <Check className="w-4 h-4 text-accent" />
//               <span>14-day free trial</span>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   )
// }

// export default Pricing




import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Check, Star, Zap, Sparkles, Crown, Rocket } from 'lucide-react';

const PricingFuturistic = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [particles, setParticles] = useState([]);

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  const pricingPlans = [
    {
      name: "Starter",
      description: "Perfect for small teams",
      price: 29,
      period: "month",
      features: [
        "Up to 5 team members",
        "10GB storage",
        "Basic analytics",
        "Email support",
        "Mobile app access"
      ],
      icon: Rocket,
      color: "from-blue-500 to-cyan-500",
      glowColor: "shadow-blue-500/50"
    },
    {
      name: "Professional",
      description: "Most popular choice",
      price: 99,
      period: "month",
      highlighted: true,
      features: [
        "Unlimited team members",
        "100GB storage",
        "Advanced analytics",
        "Priority support",
        "API access",
        "Custom integrations"
      ],
      icon: Crown,
      color: "from-purple-500 to-pink-500",
      glowColor: "shadow-purple-500/50"
    },
    {
      name: "Enterprise",
      description: "For large organizations",
      price: "Custom",
      features: [
        "Everything in Professional",
        "Unlimited storage",
        "White-label solution",
        "Dedicated support",
        "Custom development",
        "SLA guarantee"
      ],
      icon: Sparkles,
      color: "from-orange-500 to-red-500",
      glowColor: "shadow-orange-500/50"
    }
  ];

  return (
    <section id="pricing" className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden py-24">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Floating Particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        {/* Glow Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 4 }}
        />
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
            <Star className="w-5 h-5 text-yellow-400" />
            <span className="text-white font-medium">Transparent Pricing</span>
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-6xl font-black text-white mb-6 leading-tight"
          >
            Choose Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 animate-pulse">
              Power Level
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Unlock the future of advertising with our AI-powered platform. 
            Scale from startup to enterprise with plans designed for every ambition.
          </motion.p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => {
            const IconComponent = plan.icon;
            const isHighlighted = plan.highlighted;
            
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100
                }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: -5,
                  z: 50
                }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                className={`relative group ${isHighlighted ? 'lg:-mt-8' : ''}`}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Popular Badge */}
                {isHighlighted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: -20 }}
                    whileInView={{ opacity: 1, scale: 1, y: -16 }}
                    transition={{ delay: index * 0.2 + 0.4 }}
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20"
                  >
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-2 rounded-full text-sm font-bold text-white shadow-2xl border border-white/20">
                      <motion.span
                        animate={{ 
                          textShadow: [
                            "0 0 5px rgba(255,255,255,0.5)",
                            "0 0 20px rgba(255,255,255,0.8)",
                            "0 0 5px rgba(255,255,255,0.5)"
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        ⚡ MOST POPULAR
                      </motion.span>
                    </div>
                  </motion.div>
                )}

                {/* Card */}
                <div className={`
                  relative h-full rounded-3xl border backdrop-blur-md overflow-hidden
                  ${isHighlighted 
                    ? 'bg-gradient-to-br from-white/10 to-white/5 border-purple-500/50 shadow-2xl shadow-purple-500/25' 
                    : 'bg-gradient-to-br from-white/5 to-white/2 border-white/10 hover:border-white/20'
                  }
                  transition-all duration-500
                `}>
                  
                  {/* Animated Border */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl"
                    style={{
                      background: hoveredCard === index 
                        ? `linear-gradient(45deg, ${plan.color.replace('from-', '').replace('to-', ', ')})` 
                        : 'transparent',
                      opacity: hoveredCard === index ? 0.1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Glowing Icon */}
                  <div className="relative z-10 p-8">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${plan.color} p-4 mx-auto mb-6 ${plan.glowColor} shadow-2xl`}
                    >
                      <IconComponent className="w-full h-full text-white" />
                    </motion.div>

                    {/* Plan Info */}
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-black text-white mb-2">{plan.name}</h3>
                      <p className="text-gray-400 mb-6">{plan.description}</p>
                      
                      {/* Price */}
                      <div className="mb-8">
                        {typeof plan.price === 'number' ? (
                          <div className="flex items-center justify-center">
                            <span className="text-5xl font-black text-white">${plan.price}</span>
                            <div className="ml-2 text-gray-400">
                              <div className="text-sm">per</div>
                              <div className="text-sm">{plan.period}</div>
                            </div>
                          </div>
                        ) : (
                          <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                            {plan.price}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-4 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ 
                            delay: index * 0.2 + featureIndex * 0.1 + 0.5
                          }}
                          className="flex items-center gap-3"
                        >
                          <div className={`
                            flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center
                            ${isHighlighted 
                              ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                              : 'bg-gradient-to-r from-blue-500 to-cyan-500'
                            }
                          `}>
                            <Check className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-gray-300">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`
                        w-full py-4 rounded-2xl font-bold text-white transition-all duration-300
                        ${isHighlighted
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70'
                          : 'bg-gradient-to-r from-blue-500 to-cyan-500 shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70'
                        }
                      `}
                    >
                      <div className="flex items-center justify-center gap-2">
                        {isHighlighted && <Zap className="w-5 h-5" />}
                        {plan.name === "Enterprise" ? "Contact Sales" : "Start Free Trial"}
                      </div>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-8 max-w-4xl mx-auto">
            <p className="text-gray-300 mb-8 text-lg">
              All plans include enterprise-grade security, 99.9% uptime SLA, and unlimited support
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-gray-400">
              {[
                "No setup fees",
                "Cancel anytime", 
                "30-day money back",
                "24/7 support"
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <Check className="w-5 h-5 text-green-400" />
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingFuturistic;