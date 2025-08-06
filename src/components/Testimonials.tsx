// "use client"

// import { useState, useEffect } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { testimonials } from "@/data/content"

// const Testimonials = () => {
//   const [currentIndex, setCurrentIndex] = useState(0)
//   const [isAutoPlaying, setIsAutoPlaying] = useState(true)

//   // Auto-play functionality
//   useEffect(() => {
//     if (!isAutoPlaying) return

//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % testimonials.length)
//     }, 5000)

//     return () => clearInterval(interval)
//   }, [isAutoPlaying])

//   const goToSlide = (index: number) => {
//     setCurrentIndex(index)
//     setIsAutoPlaying(false)
//     setTimeout(() => setIsAutoPlaying(true), 10000) // Resume auto-play after 10s
//   }

//   const nextSlide = () => {
//     setCurrentIndex((prev) => (prev + 1) % testimonials.length)
//     setIsAutoPlaying(false)
//     setTimeout(() => setIsAutoPlaying(true), 10000)
//   }

//   const prevSlide = () => {
//     setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
//     setIsAutoPlaying(false)
//     setTimeout(() => setIsAutoPlaying(true), 10000)
//   }

//   return (
//     <section id="testimonials" className="py-24 relative overflow-hidden">
//       {/* Background Effects */}
//       <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      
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
//             <Quote className="w-4 h-4 text-accent" />
//             <span className="text-sm font-medium">Customer Stories</span>
//           </motion.div>

//           <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
//             <span className="neon-text">Loved by marketing</span>
//             <br />
//             <span className="holographic-text">teams worldwide</span>
//           </h2>
          
//           <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
//             Don't just take our word for it. Here's what industry leaders are saying 
//             about their experience with ADmyBRAND.
//           </p>
//         </motion.div>

//         {/* Traditional Carousel */}
//         <div className="relative max-w-4xl mx-auto">
//           <div className="relative overflow-hidden">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={currentIndex}
//                 initial={{ opacity: 0, x: 100 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -100 }}
//                 transition={{ duration: 0.5 }}
//               >
//                 <Card variant="glass" className="border-white/10 shadow-2xl card-3d neon-border backdrop-blur-xl bg-surface/90 cyber-glow">
//                   <CardContent className="p-8 md:p-12 text-center">
//                     {/* Rating Stars */}
//                     <div className="flex justify-center gap-1 mb-6">
//                       {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
//                         <motion.div
//                           key={i}
//                           initial={{ opacity: 0, scale: 0 }}
//                           animate={{ opacity: 1, scale: 1 }}
//                           transition={{ delay: i * 0.1 }}
//                         >
//                           <Star className="w-5 h-5 fill-accent text-accent glow-accent" />
//                         </motion.div>
//                       ))}
//                     </div>

//                     {/* Quote */}
//                     <blockquote className="text-xl md:text-2xl font-medium mb-8 leading-relaxed">
//                       "{testimonials[currentIndex].content}"
//                     </blockquote>

//                     {/* Author */}
//                     <div className="flex items-center justify-center gap-4">
//                       <motion.div
//                         whileHover={{ scale: 1.1 }}
//                         className="w-14 h-14 rounded-full bg-gradient-primary p-0.5 cyber-glow"
//                       >
//                         <div className="w-full h-full rounded-full bg-surface flex items-center justify-center">
//                           <span className="text-lg font-semibold holographic-text">
//                             {testimonials[currentIndex].name.split(' ').map(n => n[0]).join('')}
//                           </span>
//                         </div>
//                       </motion.div>
//                       <div className="text-left">
//                         <div className="font-semibold text-lg">
//                           {testimonials[currentIndex].name}
//                         </div>
//                         <div className="text-muted-foreground">
//                           {testimonials[currentIndex].role} at <span className="gradient-text">{testimonials[currentIndex].company}</span>
//                         </div>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             </AnimatePresence>
//           </div>

//           {/* Navigation */}
//           <div className="flex items-center justify-center gap-4 mt-8">
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={prevSlide}
//               className="hover:bg-surface cyber-glow hover:scale-110 transition-all"
//             >
//               <ChevronLeft className="w-5 h-5" />
//             </Button>

//             {/* Dots Indicator */}
//             <div className="flex gap-2">
//               {testimonials.map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => goToSlide(index)}
//                   className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                     index === currentIndex 
//                       ? 'bg-primary scale-125 glow-primary' 
//                       : 'bg-muted hover:bg-primary/50 hover:glow-primary'
//                   }`}
//                 />
//               ))}
//             </div>

//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={nextSlide}
//               className="hover:bg-surface cyber-glow hover:scale-110 transition-all"
//             >
//               <ChevronRight className="w-5 h-5" />
//             </Button>
//           </div>
//         </div>

//         {/* Enhanced Testimonials Grid */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.4 }}
//           viewport={{ once: true }}
//           className="grid md:grid-cols-3 gap-6 mt-16"
//         >
//           {testimonials.slice(0, 3).map((testimonial, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ scale: 1.05 }}
//               className="glass-card p-6 text-center neon-border card-3d cyber-glow"
//             >
//               <div className="flex justify-center gap-1 mb-4">
//                 {[...Array(testimonial.rating)].map((_, i) => (
//                   <Star key={i} className="w-4 h-4 fill-accent text-accent glow-accent" />
//                 ))}
//               </div>
//               <p className="text-sm mb-4 line-clamp-3">"{testimonial.content}"</p>
//               <div className="font-medium text-sm holographic-text">{testimonial.name}</div>
//               <div className="text-xs text-muted-foreground">{testimonial.company}</div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   )
// }

// export default Testimonials
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const TestimonialsFuturistic = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CMO",
      company: "TechNova Inc",
      content: "ADmyBRAND transformed our advertising strategy completely. We saw a 340% increase in ROI within the first quarter. The AI-powered insights are simply revolutionary.",
      rating: 5,
      avatar: "SC",
      metric: "340% ROI Increase",
      industry: "Technology"
    },
    {
      name: "Marcus Rodriguez",
      role: "Digital Marketing Director", 
      company: "FutureScale",
      content: "The predictive analytics helped us identify market opportunities before our competitors. We've saved over $2M in ad spend while doubling our conversion rates.",
      rating: 5,
      avatar: "MR",
      metric: "$2M+ Saved",
      industry: "E-commerce"
    },
    {
      name: "Elena Vasquez",
      role: "VP of Marketing",
      company: "InnovateCorp",
      content: "The real-time optimization and multi-channel integration made campaign management effortless. Our team productivity increased by 200% and we're reaching global markets easily.",
      rating: 5,
      avatar: "EV",
      metric: "200% Productivity",
      industry: "SaaS"
    },
    {
      name: "David Kim",
      role: "Growth Marketing Lead",
      company: "StartupX",
      content: "From startup to scale-up, ADmyBRAND grew with us. The platform's intelligence helped us optimize our limited budget and achieve enterprise-level results with minimal resources.",
      rating: 5,
      avatar: "DK",
      metric: "10x Growth",
      industry: "Fintech"
    },
    {
      name: "Rachel Thompson",
      role: "Brand Manager",
      company: "Global Brands Co",
      content: "The AI predictions are incredibly accurate. We can now forecast campaign performance with 95% accuracy and adjust strategies in real-time. It's like having a crystal ball for marketing.",
      rating: 5,
      avatar: "RT",
      metric: "95% Accuracy",
      industry: "Consumer Goods"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 15000);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 15000);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);  
    setTimeout(() => setIsAutoPlaying(true), 15000);
  };

  return (
    <section id = "testimonials" className="relative min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black overflow-hidden py-24">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        
        {/* Dynamic Light Orbs */}
        <motion.div
          className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: 0,
            y: 0,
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
            x: 0,
            y: 0,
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
            <Quote className="w-5 h-5 text-purple-400" />
            <span className="text-white font-medium">Success Stories</span>
            <motion.div
              className="w-2 h-2 bg-purple-400 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-6xl font-black text-white mb-6 leading-tight"
          >
            Trusted by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
              Industry Leaders
            </span>
            <br />Worldwide
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
          >
            Join thousands of forward-thinking companies who've revolutionized their advertising 
            strategies and achieved unprecedented growth with ADmyBRAND.
          </motion.p>
        </motion.div>

        {/* Main Testimonial Carousel */}
        <div className="relative max-w-5xl mx-auto mb-16">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100, rotateY: 15 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -100, rotateY: -15 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="relative bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-12 overflow-hidden">
                  {/* Animated Background Gradient */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10"
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                  />

                  <div className="relative z-10">
                    {/* Rating Stars */}
                    <div className="flex justify-center gap-2 mb-8">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0, rotate: -180 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          transition={{ 
                            delay: i * 0.1 + 0.5,
                            type: "spring",
                            stiffness: 200
                          }}
                        >
                          <Star className="w-6 h-6 fill-yellow-400 text-yellow-400 drop-shadow-lg" />
                        </motion.div>
                      ))}
                    </div>

                    {/* Quote */}
                    <motion.blockquote
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                      className="text-2xl md:text-3xl font-medium text-white mb-10 leading-relaxed text-center max-w-4xl mx-auto"
                    >
                      "{testimonials[currentIndex].content}"
                    </motion.blockquote>

                    {/* Author Info */}
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 }}
                      className="flex items-center justify-center gap-6"
                    >
                      {/* Avatar */}
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="relative"
                      >
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 p-1 shadow-2xl">
                          <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                            <span className="text-xl font-bold text-white">
                              {testimonials[currentIndex].avatar}
                            </span>
                          </div>
                        </div>
                        {/* Status Indicator */}
                        <motion.div
                          className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-2 border-gray-900"
                          animate={{
                            scale: [1, 1.2, 1],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </motion.div>

                      {/* Text Info */}
                      <div className="text-center">
                        <div className="text-xl font-bold text-white mb-1">
                          {testimonials[currentIndex].name}
                        </div>
                        <div className="text-gray-300 mb-2">
                          {testimonials[currentIndex].role} at{' '}
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 font-semibold">
                            {testimonials[currentIndex].company}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="px-3 py-1 bg-white/10 rounded-full text-sm font-medium text-purple-400">
                            {testimonials[currentIndex].industry}
                          </span>
                          <span className="px-3 py-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full text-sm font-bold text-green-400">
                            {testimonials[currentIndex].metric}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => goToSlide(index)}
                  whileHover={{ scale: 1.2 }}
                  className={`relative w-4 h-4 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500' 
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                >
                  {index === currentIndex && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [1, 0.5, 1],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.button>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Auto-play Control */}
          <div className="flex justify-center mt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300"
            >
              {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span className="text-sm">{isAutoPlaying ? 'Pause' : 'Play'}</span>
            </motion.button>
          </div>
        </div>

        {/* Mini Testimonials Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.6 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                z: 20
              }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              className="relative bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 overflow-hidden cursor-pointer"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Hover Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10"
                animate={{
                  opacity: hoveredCard === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
              />

              <div className="relative z-10">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 text-sm mb-4 line-clamp-3 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 p-0.5">
                    <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                      <span className="text-xs font-bold text-white">
                        {testimonial.avatar}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-gray-400">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsFuturistic;