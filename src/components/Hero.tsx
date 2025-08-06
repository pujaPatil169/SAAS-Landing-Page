// import React, { useState, useEffect, useRef } from 'react';
// import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
// import { 
//   Star, Quote, ChevronLeft, ChevronRight, Play, Pause,
//   ArrowRight, Sparkles, HelpCircle, Send, CheckCircle, 
//   Mail, Phone, MapPin, Menu, X, Github, Linkedin, Twitter
// } from 'lucide-react';

// const FuturisticLandingPage = () => {
//   const [activeSection, setActiveSection] = useState('hero');
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [currentTestimonial, setCurrentTestimonial] = useState(0);
//   const [isAutoPlaying, setIsAutoPlaying] = useState(true);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const containerRef = useRef(null);
  
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start start", "end end"]
//   });

//   const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -100]);
//   const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Sample data
//   const testimonials = [
//     {
//       name: "Sarah Chen",
//       role: "CMO",
//       company: "TechNova Inc",
//       content: "ADmyBRAND transformed our advertising strategy completely. We saw a 340% increase in ROI within the first quarter.",
//       rating: 5,
//       avatar: "SC",
//       metric: "340% ROI Increase",
//       industry: "Technology"
//     },
//     {
//       name: "Marcus Rodriguez",
//       role: "Digital Marketing Director", 
//       company: "FutureScale",
//       content: "The predictive analytics helped us identify market opportunities before our competitors. We've saved over $2M in ad spend.",
//       rating: 5,
//       avatar: "MR",
//       metric: "$2M+ Saved",
//       industry: "E-commerce"
//     },
//     {
//       name: "Elena Vasquez",
//       role: "VP of Marketing",
//       company: "InnovateCorp",
//       content: "The real-time optimization made campaign management effortless. Our team productivity increased by 200%.",
//       rating: 5,
//       avatar: "EV",
//       metric: "200% Productivity",
//       industry: "SaaS"
//     }
//   ];

//   const faqs = [
//     {
//       question: "How does AI-powered advertising optimization work?",
//       answer: "Our AI analyzes millions of data points in real-time to optimize your campaigns automatically, adjusting targeting, bidding, and creative elements for maximum ROI."
//     },
//     {
//       question: "What platforms do you integrate with?",
//       answer: "We integrate with all major advertising platforms including Google Ads, Facebook, Instagram, LinkedIn, TikTok, and many more through our unified API."
//     },
//     {
//       question: "How quickly can I see results?",
//       answer: "Most clients see significant improvements within the first 48-72 hours, with full optimization typically achieved within 2 weeks of implementation."
//     }
//   ];

//   // 3D Holographic Data Visualization Component
//   const HolographicDataViz = () => {
//     const [rotation, setRotation] = useState({ x: 0, y: 0 });
    
//     useEffect(() => {
//       const interval = setInterval(() => {
//         setRotation(prev => ({
//           x: prev.x + 0.5,
//           y: prev.y + 0.3
//         }));
//       }, 50);
//       return () => clearInterval(interval);
//     }, []);

//     return (
//       <div className="relative w-full h-96 flex items-center justify-center perspective-1000">
//         {/* Floating Holographic Panels */}
//         <motion.div
//           className="relative"
//           style={{
//             transformStyle: 'preserve-3d',
//             transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`
//           }}
//         >
//           {/* Central Core */}
//           <motion.div
//             className="w-32 h-32 bg-gradient-to-br from-purple-500/30 to-blue-500/30 rounded-lg backdrop-blur-md border border-cyan-400/30"
//             animate={{
//               scale: [1, 1.1, 1],
//               rotateZ: [0, 180, 360]
//             }}
//             transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
//             style={{ transform: 'translateZ(0px)' }}
//           >
//             <div className="w-full h-full flex items-center justify-center">
//               <div className="w-16 h-16 bg-cyan-400/20 rounded-full flex items-center justify-center">
//                 <Sparkles className="w-8 h-8 text-cyan-400" />
//               </div>
//             </div>
//           </motion.div>

//           {/* Floating Data Panels */}
//           {[...Array(6)].map((_, i) => (
//             <motion.div
//               key={i}
//               className="absolute w-24 h-16 bg-white/5 backdrop-blur-md border border-purple-400/30 rounded-lg flex items-center justify-center"
//               style={{
//                 transform: `rotateY(${i * 60}deg) translateZ(120px)`,
//               }}
//               animate={{
//                 y: [0, -10, 0],
//                 opacity: [0.7, 1, 0.7]
//               }}
//               transition={{
//                 duration: 3,
//                 repeat: Infinity,
//                 delay: i * 0.5
//               }}
//             >
//               <div className="text-xs text-cyan-400 font-mono">
//                 {i % 2 === 0 ? '+340%' : '$2.4M'}
//               </div>
//             </motion.div>
//           ))}

//           {/* Orbital Rings */}
//           {[...Array(3)].map((_, i) => (
//             <motion.div
//               key={`ring-${i}`}
//               className="absolute border border-purple-400/20 rounded-full"
//               style={{
//                 width: `${200 + i * 40}px`,
//                 height: `${200 + i * 40}px`,
//                 left: '50%',
//                 top: '50%',
//                 transform: 'translate(-50%, -50%)',
//               }}
//               animate={{
//                 rotateX: [0, 360],
//                 rotateY: [0, -360],
//               }}
//               transition={{
//                 duration: 10 + i * 2,
//                 repeat: Infinity,
//                 ease: "linear"
//               }}
//             />
//           ))}
//         </motion.div>

//         {/* Floating Particles */}
//         {[...Array(20)].map((_, i) => (
//           <motion.div
//             key={`particle-${i}`}
//             className="absolute w-1 h-1 bg-cyan-400 rounded-full"
//             style={{
//               left: `${20 + Math.random() * 60}%`,
//               top: `${20 + Math.random() * 60}%`,
//             }}
//             animate={{
//               y: [0, -50, 0],
//               opacity: [0, 1, 0],
//               scale: [0, 1, 0],
//             }}
//             transition={{
//               duration: 4 + Math.random() * 2,
//               repeat: Infinity,
//               delay: Math.random() * 2,
//             }}
//           />
//         ))}
//       </div>
//     );
//   };

//   // Navigation Component
//   const Navigation = () => (
//     <motion.nav
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       className={`fixed top-0 w-full z-50 transition-all duration-500 ${
//         isScrolled 
//           ? 'bg-black/20 backdrop-blur-xl border-b border-cyan-400/20' 
//           : 'bg-transparent'
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-6 py-4">
//         <div className="flex justify-between items-center">
//           {/* Logo */}
//           <motion.div
//             className="flex items-center space-x-3"
//             whileHover={{ scale: 1.05 }}
//           >
//             <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/30">
//               <span className="text-white font-bold">AD</span>
//             </div>
//             <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
//               ADmyBRAND
//             </span>
//           </motion.div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             {['Features', 'Pricing', 'Testimonials', 'FAQ'].map((item) => (
//               <motion.a
//                 key={item}
//                 href={`#${item.toLowerCase()}`}
//                 className="text-gray-300 hover:text-cyan-400 transition-all duration-300 relative group"
//                 whileHover={{ scale: 1.05 }}
//               >
//                 {item}
//                 <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-cyan-400 group-hover:w-full transition-all duration-300" />
//               </motion.a>
//             ))}
//           </div>

//           {/* CTA Buttons */}
//           <div className="hidden md:flex items-center space-x-4">
//             <motion.button
//               className="px-6 py-2 text-gray-300 hover:text-white transition-colors duration-300"
//               whileHover={{ scale: 1.05 }}
//             >
//               Sign In
//             </motion.button>
//             <motion.button
//               className="px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-400 text-white rounded-xl font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300"
//               whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(139, 92, 246, 0.5)" }}
//               whileTap={{ scale: 0.95 }}
//             >
//               Get Started
//             </motion.button>
//           </div>

//           {/* Mobile Menu Button */}
//           <motion.button
//             className="md:hidden text-white"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             whileTap={{ scale: 0.95 }}
//           >
//             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </motion.button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {isMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             exit={{ opacity: 0, height: 0 }}
//             className="md:hidden bg-black/90 backdrop-blur-xl border-t border-cyan-400/20"
//           >
//             <div className="px-6 py-8 space-y-6">
//               {['Features', 'Pricing', 'Testimonials', 'FAQ'].map((item, index) => (
//                 <motion.a
//                   key={item}
//                   href={`#${item.toLowerCase()}`}
//                   className="block text-gray-300 hover:text-cyan-400 text-lg transition-colors duration-300"
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: index * 0.1 }}
//                   onClick={() => setIsMenuOpen(false)}
//                 >
//                   {item}
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.nav>
//   );

//   // Hero Section Component
//   const HeroSection = () => (
//     <motion.section 
//       className="relative min-h-screen flex items-center justify-center overflow-hidden"
//       style={{ y: heroY, opacity: heroOpacity }}
//     >
//       {/* Dynamic Background */}
//       <div className="absolute inset-0">
//         <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
        
//         {/* Animated Mesh Gradient */}
//         <motion.div
//           className="absolute inset-0 opacity-40"
//           style={{
//             background: `
//               radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.3) 0%, transparent 50%),
//               radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.3) 0%, transparent 50%),
//               radial-gradient(circle at 40% 80%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)
//             `
//           }}
//           animate={{
//             backgroundPosition: [
//               '20% 50%, 80% 20%, 40% 80%',
//               '60% 30%, 20% 60%, 80% 40%',
//               '20% 50%, 80% 20%, 40% 80%'
//             ]
//           }}
//           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//         />

//         {/* Grid Pattern */}
//         <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.1)_1px,transparent_1px)] bg-[size:60px_60px] opacity-30" />

//         {/* Floating Particles */}
//         {[...Array(30)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute w-1 h-1 bg-cyan-400 rounded-full"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//             }}
//             animate={{
//               y: [0, -100, 0],
//               opacity: [0, 1, 0],
//               scale: [0, 1, 0],
//             }}
//             transition={{
//               duration: 4 + Math.random() * 3,
//               repeat: Infinity,
//               delay: Math.random() * 2,
//             }}
//           />
//         ))}
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
//         {/* Content */}
//         <motion.div
//           initial={{ opacity: 0, x: -50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8, delay: 0.2 }}
//           className="text-center lg:text-left"
//         >
//           {/* Badge */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4 }}
//             className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 backdrop-blur-md border border-purple-400/30 mb-8"
//           >
//             <Sparkles className="w-5 h-5 text-cyan-400" />
//             <span className="text-sm font-medium text-white">AI-Powered Marketing Platform</span>
//           </motion.div>

//           <motion.h1
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.6 }}
//             className="text-5xl lg:text-7xl font-black leading-tight mb-8"
//           >
//             <span className="block text-white mb-2">
//               Transform Your
//             </span>
//             <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
//               Advertising
//             </span>
//             <span className="block text-white">
//               with AI
//             </span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.8 }}
//             className="text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
//           >
//             Harness the power of artificial intelligence to optimize your advertising campaigns, 
//             predict market trends, and achieve unprecedented ROI growth.
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1.0 }}
//             className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
//           >
//             <motion.button
//               className="group relative px-10 py-4 bg-gradient-to-r from-purple-500 to-cyan-400 text-white rounded-xl font-semibold text-lg shadow-lg shadow-purple-500/30 overflow-hidden"
//               whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(139, 92, 246, 0.5)" }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <span className="relative z-10 flex items-center gap-2">
//                 Get Started Free
//                 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
//               </span>
//               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
//             </motion.button>
            
//             <motion.button
//               className="group px-10 py-4 bg-white/5 backdrop-blur-md border border-white/20 text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <span className="flex items-center gap-2">
//                 <Play className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
//                 Watch Demo
//               </span>
//             </motion.button>
//           </motion.div>

//           {/* Stats */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1.2 }}
//             className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-gray-700/50"
//           >
//             {[
//               { number: '500+', label: 'Active Campaigns' },
//               { number: '340%', label: 'Average ROI Increase' },
//               { number: '24/7', label: 'AI Monitoring' }
//             ].map((stat, index) => (
//               <div key={index} className="text-center lg:text-left">
//                 <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
//                   {stat.number}
//                 </div>
//                 <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
//               </div>
//             ))}
//           </motion.div>
//         </motion.div>

//         {/* 3D Holographic Visualization */}
//         <motion.div
//           initial={{ opacity: 0, x: 50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8, delay: 0.4 }}
//           className="relative"
//         >
//           <HolographicDataViz />
//         </motion.div>
//       </div>
//     </motion.section>
//   );

//   // Testimonials Section Component
//   const TestimonialsSection = () => {
//     useEffect(() => {
//       if (!isAutoPlaying) return;
//       const interval = setInterval(() => {
//         setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
//       }, 6000);
//       return () => clearInterval(interval);
//     }, [isAutoPlaying]);

//     return (
//       <section id="testimonials" className="relative py-24 overflow-hidden">
//         {/* Background Effects */}
//         <div className="absolute inset-0">
//           <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-cyan-900/20" />
//           <motion.div
//             className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
//             animate={{
//               x: [0, 100, 0],
//               y: [0, -50, 0],
//             }}
//             transition={{ duration: 20, repeat: Infinity }}
//           />
//         </div>

//         <div className="relative z-10 max-w-7xl mx-auto px-6">
//           {/* Header */}
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mb-20"
//           >
//             <motion.div
//               className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-md border border-purple-400/20 mb-8"
//             >
//               <Quote className="w-5 h-5 text-purple-400" />
//               <span className="text-white font-medium">Success Stories</span>
//             </motion.div>

//             <h2 className="text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
//               Trusted by{' '}
//               <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
//                 Industry Leaders
//               </span>
//             </h2>
            
//             <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
//               Join thousands of forward-thinking companies who've revolutionized their advertising 
//               strategies and achieved unprecedented growth with ADmyBRAND.
//             </p>
//           </motion.div>

//           {/* Main Testimonial Carousel */}
//           <div className="relative max-w-5xl mx-auto mb-16">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={currentTestimonial}
//                 initial={{ opacity: 0, x: 100, rotateY: 15 }}
//                 animate={{ opacity: 1, x: 0, rotateY: 0 }}
//                 exit={{ opacity: 0, x: -100, rotateY: -15 }}
//                 transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
//                 className="relative bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-12 overflow-hidden"
//               >
//                 {/* Animated Background */}
//                 <motion.div
//                   className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10"
//                   animate={{
//                     backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
//                   }}
//                   transition={{ duration: 8, repeat: Infinity }}
//                 />

//                 <div className="relative z-10">
//                   {/* Rating Stars */}
//                   <div className="flex justify-center gap-2 mb-8">
//                     {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
//                       <motion.div
//                         key={i}
//                         initial={{ opacity: 0, scale: 0, rotate: -180 }}
//                         animate={{ opacity: 1, scale: 1, rotate: 0 }}
//                         transition={{ 
//                           delay: i * 0.1 + 0.5,
//                           type: "spring",
//                           stiffness: 200
//                         }}
//                       >
//                         <Star className="w-6 h-6 fill-yellow-400 text-yellow-400 drop-shadow-lg" />
//                       </motion.div>
//                     ))}
//                   </div>

//                   {/* Quote */}
//                   <blockquote className="text-2xl md:text-3xl font-medium text-white mb-10 leading-relaxed text-center max-w-4xl mx-auto">
//                     "{testimonials[currentTestimonial].content}"
//                   </blockquote>

//                   {/* Author Info */}
//                   <div className="flex items-center justify-center gap-6">
//                     <motion.div
//                       whileHover={{ scale: 1.1, rotate: 5 }}
//                       className="relative"
//                     >
//                       <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 p-1 shadow-2xl">
//                         <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
//                           <span className="text-xl font-bold text-white">
//                             {testimonials[currentTestimonial].avatar}
//                           </span>
//                         </div>
//                       </div>
//                     </motion.div>

//                     <div className="text-center">
//                       <div className="text-xl font-bold text-white mb-1">
//                         {testimonials[currentTestimonial].name}
//                       </div>
//                       <div className="text-gray-300 mb-2">
//                         {testimonials[currentTestimonial].role} at{' '}
//                         <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-semibold">
//                           {testimonials[currentTestimonial].company}
//                         </span>
//                       </div>
//                       <div className="flex items-center gap-4 justify-center">
//                         <span className="px-3 py-1 bg-white/10 rounded-full text-sm font-medium text-purple-400">
//                           {testimonials[currentTestimonial].industry}
//                         </span>
//                         <span className="px-3 py-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full text-sm font-bold text-green-400">
//                           {testimonials[currentTestimonial].metric}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             </AnimatePresence>

//             {/* Navigation Controls */}
//             <div className="flex items-center justify-center gap-6 mt-10">
//               <motion.button
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//                 onClick={() => {
//                   setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
//                   setIsAutoPlaying(false);
//                 }}
//                 className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
//               >
//                 <ChevronLeft className="w-6 h-6" />
//               </motion.button>

//               {/* Dots */}
//               <div className="flex gap-3">
//                 {testimonials.map((_, index) => (
//                   <motion.button
//                     key={index}
//                     onClick={() => {
//                       setCurrentTestimonial(index);
//                       setIsAutoPlaying(false);
//                     }}
//                     whileHover={{ scale: 1.2 }}
//                     className={`relative w-4 h-4 rounded-full transition-all duration-300 ${
//                       index === currentTestimonial 
//                         ? 'bg-gradient-to-r from-purple-500 to-cyan-500' 
//                         : 'bg-white/30 hover:bg-white/50'
//                     }`}
//                   />
//                 ))}
//               </div>

//               <motion.button
//                 whileHover={{ scale: 1.1 }}
//                 whileTap={{ scale: 0.9 }}
//                 onClick={() => {
//                   setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
//                   setIsAutoPlaying(false);
//                 }}
//                 className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300"
//               >
//                 <ChevronRight className="w-6 h-6" />
//               </motion.button>
//             </div>
//           </div>
//         </div>
//       </section>
//     );
//   };

//   // FAQ Section Component
//   const FAQSection = () => {
//     const [openFAQ, setOpenFAQ] = useState(null);

//     return (
//       <section id="faq" className="py-24 relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />
        
//         <div className="relative max-w-4xl mx-auto px-6">
//           {/* Header */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-center mb-16"
//           >
//             <motion.div
//               className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-cyan-400/20 mb-6"
//             >
//               <HelpCircle className="w-4 h-4 text-cyan-400" />
//               <span className="text-sm font-medium text-white">FAQ</span>
//             </motion.div>

//             <h2 className="text-4xl lg:text-5xl font-black mb-6">
//               <span className="text-white">Frequently asked </span>
//               <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
//                 questions
//               </span>
//             </h2>
            
//             <p className="text-lg text-gray-300 leading-relaxed">
//               Got questions? We've got answers. If you can't find what you're looking for, 
//               feel free to reach out to our support team.
//             </p>
//           </motion.div>

//           {/* FAQ Accordion */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             viewport={{ once: true }}
//           >
//             <div className="space-y-4">
//               {faqs.map((faq, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, x: -20 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   transition={{ delay: index * 0.1 }}
//                   viewport={{ once: true }}
//                   className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl hover:border-purple-400/30 transition-all duration-300"
//                 >
//                   <motion.button
//                     className="w-full text-left p-6 font-semibold text-white hover:text-purple-400 transition-colors duration-200"
//                     onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
//                     whileHover={{ scale: 1.01 }}
//                   >
//                     <div className="flex justify-between items-center">
//                       <span>{faq.question}</span>
//                       <motion.div
//                         animate={{ rotate: openFAQ === index ? 180 : 0 }}
//                         transition={{ duration: 0.2 }}
//                       >
//                         <ChevronRight className="w-5 h-5" />
//                       </motion.div>
//                     </div>
//                   </motion.button>
                  
//                   <AnimatePresence>
//                     {openFAQ === index && (
//                       <motion.div
//                         initial={{ opacity: 0, height: 0 }}
//                         animate={{ opacity: 1, height: 'auto' }}
//                         exit={{ opacity: 0, height: 0 }}
//                         transition={{ duration: 0.3 }}
//                         className="overflow-hidden"
//                       >
//                         <div className="px-6 pb-6 text-gray-300 leading-relaxed">
//                           {faq.answer}
//                         </div>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Contact Section */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mt-16"
//           >
//             <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8">
//               <h3 className="text-2xl font-bold text-white mb-4">
//                 Still have questions?
//               </h3>
//               <p className="text-gray-300 mb-6">
//                 Our team is here to help. Get in touch and we'll get back to you within 24 hours.
//               </p>
//               <div className="flex flex-col sm:flex-row gap-4 justify-center">
//                 <motion.button
//                   whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(139, 92, 246, 0.5)" }}
//                   whileTap={{ scale: 0.95 }}
//                   className="px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-400 text-white rounded-xl font-semibold shadow-lg shadow-purple-500/30"
//                 >
//                   Contact Support
//                 </motion.button>
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="px-8 py-3 bg-white/5 backdrop-blur-md border border-white/20 text-white rounded-xl font-semibold hover:border-purple-400/30 transition-all duration-300"
//                 >
//                   Schedule Call
//                 </motion.button>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//     );
//   };

//   // Contact Form Section Component
//   const ContactSection = () => {
//     const [formData, setFormData] = useState({
//       name: '',
//       email: '',
//       company: '',
//       phone: '',
//       message: ''
//     });
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [isSubmitted, setIsSubmitted] = useState(false);

//     const handleSubmit = async (e) => {
//       e.preventDefault();
//       setIsSubmitting(true);
      
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 2000));
      
//       setIsSubmitting(false);
//       setIsSubmitted(true);
//       setFormData({ name: '', email: '', company: '', phone: '', message: '' });
      
//       // Reset submitted state after 5 seconds
//       setTimeout(() => setIsSubmitted(false), 5000);
//     };

//     const handleChange = (e) => {
//       setFormData(prev => ({
//         ...prev,
//         [e.target.name]: e.target.value
//       }));
//     };

//     return (
//       <section id="contact" className="py-24 relative overflow-hidden">
//         {/* Background Effects */}
//         <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-cyan-900/10" />
        
//         <div className="relative max-w-7xl mx-auto px-6">
//           {/* Header */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-center mb-16"
//           >
//             <h2 className="text-4xl lg:text-5xl font-black mb-6">
//               <span className="text-white">Ready to get </span>
//               <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
//                 started?
//               </span>
//             </h2>
            
//             <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
//               Let's discuss how ADmyBRAND can transform your advertising strategy. 
//               Schedule a demo or get in touch with our team.
//             </p>
//           </motion.div>

//           <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
//             {/* Contact Info */}
//             <motion.div
//               initial={{ opacity: 0, x: -30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="space-y-8"
//             >
//               <div>
//                 <h3 className="text-2xl font-bold text-white mb-4">
//                   Let's talk about your goals
//                 </h3>
//                 <p className="text-gray-300 leading-relaxed">
//                   Our team of experts is ready to help you optimize your advertising 
//                   campaigns and achieve unprecedented results with AI-powered insights.
//                 </p>
//               </div>

//               {/* Contact Details */}
//               <div className="space-y-6">
//                 {[
//                   { icon: Mail, title: 'Email us', info: 'hello@admybrand.ai', gradient: 'from-purple-500 to-cyan-400' },
//                   { icon: Phone, title: 'Call us', info: '+65 8123 4567', gradient: 'from-cyan-400 to-purple-500' },
//                   { icon: MapPin, title: 'Visit us', info: 'Singapore • Bangalore • Indore', gradient: 'from-purple-400 to-pink-400' }
//                 ].map((contact, index) => (
//                   <motion.div
//                     key={index}
//                     whileHover={{ scale: 1.02 }}
//                     className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:border-purple-400/30 transition-all duration-300"
//                   >
//                     <div className={`w-12 h-12 bg-gradient-to-r ${contact.gradient} rounded-lg flex items-center justify-center`}>
//                       <contact.icon className="w-6 h-6 text-white" />
//                     </div>
//                     <div>
//                       <div className="font-semibold text-white">{contact.title}</div>
//                       <div className="text-gray-300">{contact.info}</div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>

//               {/* Features List */}
//               <div className="space-y-4">
//                 <h4 className="font-semibold text-white">What you can expect:</h4>
//                 <div className="space-y-3">
//                   {[
//                     "Personalized demo tailored to your needs",
//                     "Free campaign analysis and optimization suggestions",
//                     "Direct access to our AI and data science experts",
//                     "Custom pricing based on your requirements"
//                   ].map((item, index) => (
//                     <motion.div
//                       key={index}
//                       initial={{ opacity: 0, x: -20 }}
//                       whileInView={{ opacity: 1, x: 0 }}
//                       transition={{ delay: index * 0.1 }}
//                       viewport={{ once: true }}
//                       className="flex items-center gap-3"
//                     >
//                       <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
//                       <span className="text-gray-300">{item}</span>
//                     </motion.div>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>

//             {/* Contact Form */}
//             <motion.div
//               initial={{ opacity: 0, x: 30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6, delay: 0.2 }}
//               viewport={{ once: true }}
//             >
//               <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl">
//                 <h3 className="text-xl font-semibold text-white mb-6">
//                   Send us a message
//                 </h3>
                
//                 <form onSubmit={handleSubmit} className="space-y-6">
//                   <div className="grid md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-300 mb-2">
//                         Full Name *
//                       </label>
//                       <input
//                         type="text"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-3 bg-white/5 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400/50 transition-colors duration-300"
//                         placeholder="John Doe"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-300 mb-2">
//                         Email *
//                       </label>
//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-3 bg-white/5 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400/50 transition-colors duration-300"
//                         placeholder="john@company.com"
//                       />
//                     </div>
//                   </div>

//                   <div className="grid md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-300 mb-2">
//                         Company
//                       </label>
//                       <input
//                         type="text"
//                         name="company"
//                         value={formData.company}
//                         onChange={handleChange}
//                         className="w-full px-4 py-3 bg-white/5 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400/50 transition-colors duration-300"
//                         placeholder="Your Company"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-300 mb-2">
//                         Phone
//                       </label>
//                       <input
//                         type="tel"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleChange}
//                         className="w-full px-4 py-3 bg-white/5 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400/50 transition-colors duration-300"
//                         placeholder="+1 (555) 000-0000"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-2">
//                       Message *
//                     </label>
//                     <textarea
//                       name="message"
//                       value={formData.message}
//                       onChange={handleChange}
//                       required
//                       rows={4}
//                       className="w-full px-4 py-3 bg-white/5 backdrop-blur-md border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400/50 transition-colors duration-300 resize-none"
//                       placeholder="Tell us about your advertising goals and how we can help..."
//                     />
//                   </div>

//                   <motion.button
//                     type="submit"
//                     disabled={isSubmitting}
//                     whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(139, 92, 246, 0.5)" }}
//                     whileTap={{ scale: 0.98 }}
//                     className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-400 text-white rounded-xl font-semibold text-lg shadow-lg shadow-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
//                   >
//                     {isSubmitting ? (
//                       <div className="flex items-center justify-center gap-2">
//                         <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                         Sending...
//                       </div>
//                     ) : isSubmitted ? (
//                       <div className="flex items-center justify-center gap-2">
//                         <CheckCircle className="w-5 h-5" />
//                         Message Sent!
//                       </div>
//                     ) : (
//                       <div className="flex items-center justify-center gap-2">
//                         <Send className="w-5 h-5" />
//                         Send Message
//                       </div>
//                     )}
//                   </motion.button>
//                 </form>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>
//     );
//   };

//   // Footer Component
//   const FooterSection = () => {
//     const footerLinks = {
//       product: [
//         { name: "Features", href: "#features" },
//         { name: "Pricing", href: "#pricing" },
//         { name: "Analytics", href: "#" },
//         { name: "Integrations", href: "#" },
//       ],
//       company: [
//         { name: "About", href: "#" },
//         { name: "Blog", href: "#" },
//         { name: "Careers", href: "#" },
//         { name: "Press", href: "#" },
//       ],
//       resources: [
//         { name: "Documentation", href: "#" },
//         { name: "Help Center", href: "#" },
//         { name: "API Reference", href: "#" },
//         { name: "Status", href: "#" },
//       ],
//       legal: [
//         { name: "Privacy Policy", href: "#" },
//         { name: "Terms of Service", href: "#" },
//         { name: "Cookie Policy", href: "#" },
//         { name: "GDPR", href: "#" },
//       ],
//     };

//     const socialLinks = [
//       { name: "Twitter", href: "#", icon: Twitter },
//       { name: "LinkedIn", href: "#", icon: Linkedin },
//       { name: "GitHub", href: "#", icon: Github },
//     ];

//     return (
//       <footer className="relative bg-black/50 border-t border-white/10">
//         {/* Background Effects */}
//         <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent" />
        
//         <div className="relative max-w-7xl mx-auto px-6">
//           {/* Main Footer Content */}
//           <div className="py-16">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
//               {/* Company Info */}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6 }}
//                 viewport={{ once: true }}
//                 className="lg:col-span-2"
//               >
//                 <div className="flex items-center space-x-3 mb-4">
//                   <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/30">
//                     <span className="text-white font-bold">AD</span>
//                   </div>
//                   <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
//                     ADmyBRAND
//                   </span>
//                 </div>
                
//                 <p className="text-gray-300 mb-6 leading-relaxed">
//                   Transform your advertising strategy with AI-powered insights and optimization. 
//                   Join thousands of companies achieving unprecedented growth.
//                 </p>

//                 {/* Contact Info */}
//                 <div className="space-y-3">
//                   <div className="flex items-center gap-3 text-sm text-gray-400">
//                     <Mail className="w-4 h-4" />
//                     <span>hello@admybrand.ai</span>
//                   </div>
//                   <div className="flex items-center gap-3 text-sm text-gray-400">
//                     <Phone className="w-4 h-4" />
//                     <span>+65 8123 4567</span>
//                   </div>
//                   <div className="flex items-center gap-3 text-sm text-gray-400">
//                     <MapPin className="w-4 h-4" />
//                     <span>Singapore • Bangalore • Indore</span>
//                   </div>
//                 </div>
//               </motion.div>

//               {/* Footer Links */}
//               {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
//                 <motion.div
//                   key={category}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
//                   viewport={{ once: true }}
//                 >
//                   <h3 className="font-semibold text-white mb-4 capitalize">{category}</h3>
//                   <ul className="space-y-3">
//                     {links.map((link) => (
//                       <li key={link.name}>
//                         <a
//                           href={link.href}
//                           className="text-gray-400 hover:text-white transition-colors duration-200"
//                         >
//                           {link.name}
//                         </a>
//                       </li>
//                     ))}
//                   </ul>
//                 </motion.div>
//               ))}
//             </div>
//           </div>

//           {/* Newsletter Section */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.5 }}
//             viewport={{ once: true }}
//             className="py-8 border-t border-white/10"
//           >
//             <div className="flex flex-col md:flex-row items-center justify-between gap-6">
//               <div>
//                 <h3 className="font-semibold text-white mb-2">Stay updated</h3>
//                 <p className="text-gray-400">
//                   Get the latest news and updates from ADmyBRAND.
//                 </p>
//               </div>
//               <div className="flex gap-2 w-full md:w-auto">
//                 <input
//                   type="email"
//                   placeholder="Enter your email"
//                   className="bg-white/5 backdrop-blur-md border border-white/20 rounded-lg px-4 py-2 text-white placeholder-gray-400 flex-1 md:w-64 focus:outline-none focus:border-purple-400/50 transition-colors duration-300"
//                 />
//                 <motion.button
//                   whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)" }}
//                   whileTap={{ scale: 0.95 }}
//                   className="px-6 py-2 bg-gradient-to-r from-purple-500 to-cyan-400 text-white rounded-lg font-semibold shadow-lg shadow-purple-500/30"
//                 >
//                   Subscribe
//                 </motion.button>
//               </div>
//             </div>
//           </motion.div>

//           {/* Bottom Section */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.6 }}
//             viewport={{ once: true }}
//             className="py-8 border-t border-white/10"
//           >
//             <div className="flex flex-col md:flex-row items-center justify-between gap-4">
//               <div className="text-gray-400 text-sm">
//                 © 2024 ADmyBRAND. All rights reserved.
//               </div>
              
//               {/* Social Links */}
//               <div className="flex items-center gap-4">
//                 {socialLinks.map((social) => (
//                   <motion.a
//                     key={social.name}
//                     href={social.href}
//                     whileHover={{ scale: 1.1 }}
//                     className="w-10 h-10 bg-white/5 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/10 hover:border-purple-400/30 transition-all duration-300"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                   >
//                     <social.icon className="w-4 h-4 text-gray-400 hover:text-white transition-colors duration-200" />
//                   </motion.a>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </footer>
//     );
//   };

//   return (
//     <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-x-hidden">
//       <Navigation />
//       <HeroSection />
//       <TestimonialsSection />
//       <FAQSection />
//       <ContactSection />
//       <FooterSection />



import React, { useEffect, useRef } from 'react';
import './NeuroVisionHero.css'; // We'll extract the CSS into a separate file

const NeuroVisionHero: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const bgAnimationRef = useRef<HTMLDivElement>(null);
  const statNumbersRef = useRef<NodeListOf<Element> | null>(null);

  useEffect(() => {
    // Custom cursor
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }

      // Parallax effect for dashboard
      if (dashboardRef.current) {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 10;
        dashboardRef.current.style.transform = `rotateX(${15 + y}deg) rotateY(${-5 + x}deg) translateZ(100px)`;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Generate random constellations
    const createConstellation = () => {
      if (!bgAnimationRef.current) return;
      
      const constellation = document.createElement('div');
      constellation.className = 'constellation';
      constellation.style.left = `${Math.random() * 100}%`;
      constellation.style.top = `${Math.random() * 100}%`;
      constellation.style.animationDelay = `${Math.random() * 8}s`;
      constellation.style.animationDuration = `${8 + Math.random() * 4}s`;
      bgAnimationRef.current.appendChild(constellation);
    };

    // Create 50 constellation points
    for (let i = 0; i < 50; i++) {
      createConstellation();
    }

    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        if (cursorRef.current) {
          cursorRef.current.style.transform = 'scale(2)';
        }
      });
      
      btn.addEventListener('mouseleave', () => {
        if (cursorRef.current) {
          cursorRef.current.style.transform = 'scale(1)';
        }
      });
    });

    // Animated counter for stats
    const animateCounter = (element: HTMLElement, target: number, duration: number) => {
      let start = 0;
      const increment = target / (duration / 16);
      
      const updateCounter = () => {
        start += increment;
        if (start >= target) {
          element.textContent = target.toLocaleString();
        } else {
          element.textContent = Math.floor(start).toLocaleString();
          requestAnimationFrame(updateCounter);
        }
      };
      updateCounter();
    };

    // Initialize counters when component mounts
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbersRef.current = statNumbers;
    
    const counterTimeout = setTimeout(() => {
      if (statNumbers.length > 1) {
        animateCounter(statNumbers[0] as HTMLElement, 2400000, 2000);
        animateCounter(statNumbers[1] as HTMLElement, 150, 1500);
      }
    }, 1000);

    // Add interactive orb pulsing on hover
    const orbs = document.querySelectorAll('.orb');
    orbs.forEach(orb => {
      orb.addEventListener('mouseenter', () => {
        orb.setAttribute('style', 'transform: scale(1.2); box-shadow: 0 0 50px rgba(0, 255, 255, 1);');
      });
      
      orb.addEventListener('mouseleave', () => {
        orb.setAttribute('style', 'transform: scale(1); box-shadow: 0 0 30px rgba(0, 255, 255, 0.6);');
      });
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(counterTimeout);
    };
  }, []);

  return (
    <div className="viewport">
      {/* Custom cursor */}
      <div className="cursor" ref={cursorRef}></div>
      
      {/* Animated Background */}
      <div className="bg-animation" ref={bgAnimationRef}>
        {/* Dynamic constellations will be added by JavaScript */}
      </div>

      {/* Light Beams */}
      <div className="light-beam" style={{ left: '10%', animationDelay: '0s' }}></div>
      <div className="light-beam" style={{ left: '30%', animationDelay: '4s' }}></div>
      <div className="light-beam" style={{ left: '70%', animationDelay: '8s' }}></div>

      {/* HUD Interface */}
      <div className="hud">
        <div className="hud-corner top-left"></div>
        <div className="hud-corner top-right"></div>
        <div className="hud-corner bottom-left"></div>
        <div className="hud-corner bottom-right"></div>
      </div>

      {/* Hero Section */}
      <div className="hero">
        {/* Data Orbs */}
        <div className="data-orbs">
          <div className="orb"></div>
          <div className="orb"></div>
          <div className="orb"></div>
          <div className="orb"></div>
          {/* Data streams connecting orbs */}
          <div className="data-stream" style={{ top: '20%', left: '50%', animationDelay: '0s' }}></div>
          <div className="data-stream" style={{ top: '40%', left: '70%', animationDelay: '1s' }}></div>
          <div className="data-stream" style={{ top: '60%', left: '30%', animationDelay: '2s' }}></div>
        </div>

        {/* Holographic Dashboard */}
        <div className="holo-dashboard" ref={dashboardRef}>
          <div className="panel-glow"></div>
          <div className="glass-panel"></div>
          
          {/* Content */}
          <div className="content">
            <h1 className="logo">NeuroVision</h1>
            <p className="tagline">Global Data Intelligence</p>
            <p className="description">
              Step into the future of data visualization. Our AI platform transforms complex global datasets into immersive, real-time insights that revolutionize decision-making across industries.
            </p>
            
            <div className="cta-buttons">
              <a href="#" className="btn btn-primary">Enter System</a>
              <a href="#" className="btn">Learn More</a>
            </div>

            <div className="stats">
              <div className="stat">
                <span className="stat-number">2.4M</span>
                <span className="stat-label">Data Points</span>
              </div>
              <div className="stat">
                <span className="stat-number">150+</span>
                <span className="stat-label">Countries</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Real-time</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Charts */}
        <div className="floating-charts">
          <div className="chart-line"></div>
          <div className="chart-line"></div>
          <div className="chart-line"></div>
          <div className="chart-line"></div>
        </div>
      </div>
    </div>
  );
};

export default NeuroVisionHero;