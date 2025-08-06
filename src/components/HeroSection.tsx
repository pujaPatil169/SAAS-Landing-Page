import React, { useEffect, useRef } from 'react';

const AdmyBrandHero: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dataVizBgRef = useRef<HTMLDivElement>(null);
  const primaryCTARef = useRef<HTMLAnchorElement>(null);

  // CSS variables
  const cssVariables = {
    '--electric-blue': '#00D4FF',
    '--neon-purple': '#8B5FFF',
    '--quantum-green': '#00FF94',
    '--plasma-orange': '#FF6B35',
    '--cyber-yellow': '#FFFF00',
    '--hologram-white': '#F0F8FF',
    '--dark-bg': '#0a0a0a',
  } as React.CSSProperties;

  // Custom Cursor with Data Particle Trails
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    
    const trails: HTMLDivElement[] = [];
    const maxTrails = 15;
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Create particle trail
      if (Math.random() > 0.7) {
        createTrail(e.clientX, e.clientY);
      }
    };
    
    function createTrail(x: number, y: number) {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      trail.style.left = x + 'px';
      trail.style.top = y + 'px';
      document.body.appendChild(trail);
      
      trails.push(trail);
      
      if (trails.length > maxTrails) {
        const oldTrail = trails.shift();
        if (oldTrail && oldTrail.parentNode) {
          document.body.removeChild(oldTrail);
        }
      }
      
      setTimeout(() => {
        if (trail.parentNode) {
          trail.style.opacity = '0';
          setTimeout(() => {
            if (trail.parentNode) {
              document.body.removeChild(trail);
            }
          }, 2000);
        }
      }, 100);
    }
    
    function animateCursor() {
      if (!cursor) return;
      
      cursorX += (mouseX - cursorX) * 0.12;
      cursorY += (mouseY - cursorY) * 0.12;
      
      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';
      
      requestAnimationFrame(animateCursor);
    }
    
    document.addEventListener('mousemove', handleMouseMove);
    animateCursor();
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Data Visualization Background Generator
  useEffect(() => {
    const container = dataVizBgRef.current;
    if (!container) return;
    
    const streamCount = 60;
    const nodeCount = 40;
    
    // Create data streams
    for (let i = 0; i < streamCount; i++) {
      const stream = document.createElement('div');
      stream.className = 'data-stream';
      
      const angle = Math.random() * 360;
      const length = Math.random() * 300 + 100;
      
      stream.style.left = Math.random() * 100 + '%';
      stream.style.top = Math.random() * 100 + '%';
      stream.style.height = length + 'px';
      stream.style.transform = `rotate(${angle}deg)`;
      stream.style.animationDelay = Math.random() * 4 + 's';
      
      container.appendChild(stream);
    }
    
    // Create data nodes
    for (let i = 0; i < nodeCount; i++) {
      const node = document.createElement('div');
      node.className = 'data-node';
      node.style.left = Math.random() * 100 + '%';
      node.style.top = Math.random() * 100 + '%';
      node.style.animationDelay = Math.random() * 3 + 's';
      container.appendChild(node);
    }
    
    return () => {
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, []);

  // Interactive Hover Effects
  useEffect(() => {
    const ctaBtns = document.querySelectorAll('.cta-btn');
    const title = document.querySelector('.hero-title');
    const cards = document.querySelectorAll('.analytics-card');
    const cursor = cursorRef.current;
    
    const handleBtnEnter = () => {
      if (cursor) {
        cursor.style.transform = 'scale(1.8)';
        cursor.style.background = 'radial-gradient(circle, var(--quantum-green) 0%, transparent 70%)';
      }
    };
    
    const handleBtnLeave = () => {
      if (cursor) {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = 'radial-gradient(circle, var(--electric-blue) 0%, transparent 70%)';
      }
    };
    
    ctaBtns.forEach(btn => {
      btn.addEventListener('mouseenter', handleBtnEnter);
      btn.addEventListener('mouseleave', handleBtnLeave);
    });
    
    const handleTitleEnter = () => {
      if (title) {
        title.style.animationDuration = '1s, 1s';
      }
    };
    
    const handleTitleLeave = () => {
      if (title) {
        title.style.animationDuration = '4s, 3s';
      }
    };
    
    if (title) {
      title.addEventListener('mouseenter', handleTitleEnter);
      title.addEventListener('mouseleave', handleTitleLeave);
    }
    
    const handleCardEnter = (e: Event) => {
      const card = e.target as HTMLElement;
      card.style.transform = 'translateY(-15px) rotateY(10deg) scale(1.05)';
      card.style.boxShadow = '0 25px 50px rgba(0, 212, 255, 0.2)';
    };
    
    const handleCardLeave = (e: Event) => {
      const card = e.target as HTMLElement;
      card.style.transform = '';
      card.style.boxShadow = '';
    };
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', handleCardEnter);
      card.addEventListener('mouseleave', handleCardLeave);
    });
    
    return () => {
      ctaBtns.forEach(btn => {
        btn.removeEventListener('mouseenter', handleBtnEnter);
        btn.removeEventListener('mouseleave', handleBtnLeave);
      });
      
      if (title) {
        title.removeEventListener('mouseenter', handleTitleEnter);
        title.removeEventListener('mouseleave', handleTitleLeave);
      }
      
      cards.forEach(card => {
        card.removeEventListener('mouseenter', handleCardEnter);
        card.removeEventListener('mouseleave', handleCardLeave);
      });
    };
  }, []);

  // Magnetic Button Effect for Primary CTA
  useEffect(() => {
    const primaryBtn = primaryCTARef.current;
    if (!primaryBtn) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = primaryBtn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const distance = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
      );
      
      if (distance < 120) {
        const strength = (120 - distance) / 120;
        const offsetX = (e.clientX - centerX) * strength * 0.2;
        const offsetY = (e.clientY - centerY) * strength * 0.2;
        
        primaryBtn.style.transform = `translateY(-3px) scale(1.05) translate(${offsetX}px, ${offsetY}px)`;
      } else {
        primaryBtn.style.transform = '';
      }
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Animated Counter Effect
  useEffect(() => {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          const finalText = target.textContent || '';
          
          // Extract number from text
          const match = finalText.match(/\d+/);
          if (match) {
            const finalNumber = parseInt(match[0]);
            animateNumber(target, 0, finalNumber, finalText, 2000);
          }
          
          observer.unobserve(target);
        }
      });
    });
    
    counters.forEach(counter => observer.observe(counter));
    
    return () => {
      counters.forEach(counter => observer.unobserve(counter));
    };
  }, []);

  function animateNumber(element: HTMLElement, start: number, end: number, template: string, duration: number) {
    const startTime = performance.now();
    
    function update(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(start + (end - start) * easeOutExpo(progress));
      
      element.textContent = template.replace(/\d+/, current.toString());
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = template;
      }
    }
    
    requestAnimationFrame(update);
  }
  
  function easeOutExpo(t: number) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  // Performance Optimization
  useEffect(() => {
    // Reduce animations on mobile
    if (window.innerWidth < 768) {
      const dataViz = dataVizBgRef.current;
      if (dataViz) {
        const children = dataViz.children;
        for (let i = children.length - 1; i >= 20; i--) {
          dataViz.removeChild(children[i]);
        }
      }
    }
  }, []);

  return (
    <>
      <div className="custom-cursor" ref={cursorRef}></div>
      
        <section className="hero" id="hero" style={{ ...cssVariables, paddingTop: '6rem' }}>
        {/* Data Visualization Background */}
        <div className="data-viz-bg" ref={dataVizBgRef}></div>
        
        {/* Energy Rings */}
        <div className="energy-ring ring-1"></div>
        <div className="energy-ring ring-2"></div>
        <div className="energy-ring ring-3"></div>
        
        {/* Floating Analytics Cards */}
        <div className="analytics-card card-1">
          <div className="card-metric">247%</div>
          <div className="card-label">ROI Increase</div>
        </div>
        
        <div className="analytics-card card-2">
          <div className="card-metric">99.7%</div>
          <div className="card-label">Uptime SLA</div>
        </div>
        
        <div className="analytics-card card-3">
          <div className="card-metric">2.5M+</div>
          <div className="card-label">Ad Impressions</div>
        </div>
        
        <div className="analytics-card card-4">
          <div className="card-metric">45ms</div>
          <div className="card-label">Avg Response</div>
        </div>
        
        {/* Main Content */}
        <div className="hero-content">
          {/* Brand Logo */}
          <div className="brand-logo">
            <div className="logo-text">ADmy<span className="logo-accent">BRAND</span></div>
          </div>
          
          {/* Main Headline */}
          <h1 className="hero-title">
            The Future of Programmatic Advertising
          </h1>
          
          {/* Value Proposition */}
          <p className="hero-subtitle">
            Analytics-driven marketplace revolutionizing ATL advertising with AI-powered precision
          </p>
          
          <p className="hero-description">
            Transform traditional media placement with our innovative big data analytics and programmatic advertising solutions. Connect brands with premium ad-spaces through intelligent automation.
          </p>
          
          {/* Call to Action Buttons */}
          <div className="cta-container">
            <a href="#" className="cta-btn cta-primary" ref={primaryCTARef}>
              Start Free Trial
            </a>
            <a href="#" className="cta-btn cta-secondary">
              Watch Demo
            </a>
          </div>
          
          {/* Key Metrics */}
          <div className="stats-row">
            <div className="stat-item">
              <span className="stat-number">500K+</span>
              <div className="stat-label">Active Campaigns</div>
            </div>
            <div className="stat-item">
              <span className="stat-number">95%</span>
              <div className="stat-label">Client Retention</div>
            </div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <div className="stat-label">Real-time Analytics</div>
            </div>
          </div>
          
          {/* Trusted By Section */}
          <div className="trusted-by">
            <div className="trusted-label">Trusted by Leading Brands</div>
            <div className="company-logos">
              <div className="company-logo">Fortune 500</div>
              <div className="company-logo">StartupHub</div>
              <div className="company-logo">TechCorp</div>
              <div className="company-logo">BrandMax</div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-text">Explore</div>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* CSS Styles */}
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: var(--dark-bg);
          overflow-x: hidden;
          cursor: none;
          line-height: 1.6;
        }

        /* Custom Cursor */
        .custom-cursor {
          position: fixed;
          width: 20px;
          height: 20px;
          background: radial-gradient(circle, var(--electric-blue) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          z-index: 10000;
          transition: transform 0.1s ease;
          mix-blend-mode: screen;
        }

        .cursor-trail {
          position: fixed;
          width: 4px;
          height: 4px;
          background: var(--quantum-green);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          opacity: 0.8;
          transition: opacity 2s ease-out;
        }

        /* Hero Container */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(ellipse at center, #1a1a2e 0%, #16213e 50%, #0f0f23 100%);
          overflow: hidden;
          padding: 0 20px;
        }

        /* Data Visualization Background */
        .data-viz-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.1;
          z-index: 1;
        }

        .data-stream {
          position: absolute;
          width: 2px;
          background: linear-gradient(90deg, transparent 0%, var(--electric-blue) 50%, transparent 100%);
          animation: data-flow 4s ease-in-out infinite;
        }

        .data-node {
          position: absolute;
          width: 6px;
          height: 6px;
          background: var(--quantum-green);
          border-radius: 50%;
          box-shadow: 0 0 15px var(--quantum-green);
          animation: pulse-data 3s ease-in-out infinite;
        }

        @keyframes data-flow {
          0%, 100% { opacity: 0.2; transform: scaleY(1); }
          50% { opacity: 0.8; transform: scaleY(1.5); }
        }

        @keyframes pulse-data {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.8); opacity: 1; }
        }

        /* Floating Analytics Cards */
        .analytics-card {
          position: absolute;
          background: rgba(139, 95, 255, 0.1);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          padding: 20px;
          color: var(--hologram-white);
          font-size: 12px;
          animation: float-card 8s ease-in-out infinite;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          min-width: 150px;
        }

        .card-1 {
          top: 15%;
          left: 8%;
          animation-delay: 0s;
        }

        .card-2 {
          top: 25%;
          right: 10%;
          animation-delay: 2s;
        }

        .card-3 {
          bottom: 30%;
          left: 12%;
          animation-delay: 4s;
        }

        .card-4 {
          bottom: 20%;
          right: 8%;
          animation-delay: 6s;
        }

        @keyframes float-card {
          0%, 100% { transform: translateY(0px) rotateY(0deg); }
          25% { transform: translateY(-15px) rotateY(5deg); }
          75% { transform: translateY(-10px) rotateY(-5deg); }
        }

        .card-metric {
          font-size: 18px;
          font-weight: 700;
          color: var(--electric-blue);
          margin-bottom: 5px;
        }

        .card-label {
          opacity: 0.8;
          font-size: 11px;
        }

        /* Main Content */
        .hero-content {
          position: relative;
          z-index: 10;
          text-align: center;
          max-width: 1100px;
          animation: materialize 2s ease-out;
        }

        @keyframes materialize {
          0% { 
            opacity: 0; 
            transform: translateY(60px) scale(0.95);
            filter: blur(20px);
          }
          100% { 
            opacity: 1; 
            transform: translateY(0) scale(1);
            filter: blur(0px);
          }
        }

        /* Brand Logo */
        .brand-logo {
          display: inline-flex;
          align-items: center;
          margin-bottom: 30px;
          animation: fade-in-up 1.5s ease-out 0.3s both;
        }

        .logo-text {
          font-size: 2.5rem;
          font-weight: 800;
          background: linear-gradient(45deg, var(--electric-blue), var(--neon-purple), var(--quantum-green));
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          letter-spacing: -0.02em;
        }

        .logo-accent {
          color: var(--plasma-orange);
        }

        /* Main Headline */
        .hero-title {
          font-size: clamp(2.5rem, 7vw, 6rem);
          font-weight: 900;
          background: linear-gradient(45deg, var(--electric-blue), var(--neon-purple), var(--quantum-green), var(--electric-blue));
          background-size: 400% 400%;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          animation: gradient-flow 4s ease-in-out infinite, text-glow 3s ease-in-out infinite alternate;
          margin-bottom: 25px;
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        @keyframes gradient-flow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes text-glow {
          0% { text-shadow: 0 0 30px rgba(0, 212, 255, 0.3); }
          100% { text-shadow: 0 0 60px rgba(139, 95, 255, 0.6), 0 0 90px rgba(0, 255, 148, 0.2); }
        }

        /* Value Proposition */
        .hero-subtitle {
          font-size: clamp(1.1rem, 2.5vw, 1.4rem);
          color: rgba(240, 248, 255, 0.9);
          margin-bottom: 15px;
          animation: fade-in-up 1.5s ease-out 0.5s both;
          font-weight: 300;
        }

        .hero-description {
          font-size: clamp(1rem, 2vw, 1.2rem);
          color: rgba(240, 248, 255, 0.7);
          margin-bottom: 40px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          animation: fade-in-up 1.5s ease-out 0.7s both;
        }

        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        /* CTA Buttons */
        .cta-container {
          display: flex;
          gap: 25px;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 50px;
          animation: fade-in-up 1.5s ease-out 1s both;
        }

        .cta-btn {
          position: relative;
          padding: 16px 35px;
          border: 2px solid transparent;
          color: var(--hologram-white);
          text-decoration: none;
          font-size: 1.1rem;
          font-weight: 600;
          border-radius: 50px;
          transition: all 0.3s ease;
          overflow: hidden;
          backdrop-filter: blur(10px);
          cursor: pointer;
          transform-style: preserve-3d;
          min-width: 200px;
        }

        .cta-primary {
          background: linear-gradient(45deg, rgba(0, 212, 255, 0.2), rgba(139, 95, 255, 0.2));
          animation: magnetic-pulse 3s ease-in-out infinite;
        }

        .cta-secondary {
          background: linear-gradient(45deg, rgba(255, 107, 53, 0.1), rgba(139, 95, 255, 0.1));
          border: 2px solid rgba(255, 255, 255, 0.2);
        }

        .cta-btn::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: linear-gradient(45deg, var(--electric-blue), var(--neon-purple), var(--quantum-green), var(--electric-blue));
          background-size: 400% 400%;
          border-radius: 50px;
          z-index: -1;
          animation: gradient-flow 4s ease-in-out infinite;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .cta-primary::before {
          opacity: 1;
        }

        .cta-btn::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s ease;
        }

        .cta-btn:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 15px 35px rgba(0, 212, 255, 0.3);
        }

        .cta-btn:hover::after {
          left: 100%;
        }

        .cta-secondary:hover::before {
          opacity: 0.5;
        }

        @keyframes magnetic-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }

        /* Stats Section */
        .stats-row {
          display: flex;
          justify-content: center;
          gap: 60px;
          margin-top: 60px;
          flex-wrap: wrap;
          animation: fade-in-up 1.5s ease-out 1.2s both;
        }

        .stat-item {
          text-align: center;
          color: var(--hologram-white);
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          background: linear-gradient(45deg, var(--quantum-green), var(--electric-blue));
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          display: block;
          animation: counter-up 2s ease-out 1.5s both;
        }

        .stat-label {
          font-size: 0.9rem;
          opacity: 0.8;
          margin-top: 5px;
        }

        @keyframes counter-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        /* Trusted By Section */
        .trusted-by {
          margin-top: 80px;
          animation: fade-in-up 1.5s ease-out 1.4s both;
        }

        .trusted-label {
          color: rgba(240, 248, 255, 0.6);
          font-size: 0.9rem;
          margin-bottom: 30px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .company-logos {
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
          opacity: 0.4;
        }

        .company-logo {
          background: rgba(255, 255, 255, 0.1);
          padding: 15px 25px;
          border-radius: 10px;
          color: var(--hologram-white);
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .company-logo:hover {
          opacity: 1;
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.15);
        }

        /* Energy Rings */
        .energy-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          border: 1px solid rgba(0, 212, 255, 0.1);
          border-radius: 50%;
          animation: energy-pulse 6s ease-in-out infinite;
          z-index: 2;
        }

        .ring-1 {
          width: 600px;
          height: 600px;
          transform: translate(-50%, -50%);
          animation-delay: 0s;
        }

        .ring-2 {
          width: 800px;
          height: 800px;
          transform: translate(-50%, -50%);
          animation-delay: 2s;
          border-color: rgba(139, 95, 255, 0.1);
        }

        .ring-3 {
          width: 1000px;
          height: 1000px;
          transform: translate(-50%, -50%);
          animation-delay: 4s;
          border-color: rgba(0, 255, 148, 0.1);
        }

        @keyframes energy-pulse {
          0%, 100% { 
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.2;
          }
          50% { 
            transform: translate(-50%, -50%) scale(1.05);
            opacity: 0.4;
          }
        }

        /* Scroll Indicator */
        .scroll-indicator {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          color: rgba(240, 248, 255, 0.6);
          animation: bounce 2s ease-in-out infinite;
          z-index: 10;
        }

        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0px); }
          50% { transform: translateX(-50%) translateY(10px); }
        }

        .scroll-text {
          font-size: 0.8rem;
          letter-spacing: 2px;
          margin-bottom: 15px;
          text-transform: uppercase;
        }

        .scroll-line {
          width: 2px;
          height: 30px;
          background: linear-gradient(to bottom, var(--electric-blue), transparent);
          margin: 0 auto;
          animation: scroll-flow 2s ease-in-out infinite;
        }

        @keyframes scroll-flow {
          0% { height: 30px; opacity: 1; }
          100% { height: 0px; opacity: 0; }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .hero {
            padding: 20px 15px;
            min-height: 100vh;
          }
          
          .logo-text {
            font-size: 2rem;
          }
          
          .hero-title {
            font-size: 2.5rem;
            margin-bottom: 20px;
          }
          
          .cta-container {
            flex-direction: column;
            align-items: center;
            gap: 15px;
          }
          
          .cta-btn {
            width: 280px;
          }
          
          .stats-row {
            gap: 40px;
            margin-top: 40px;
          }
          
          .stat-number {
            font-size: 2rem;
          }
          
          .analytics-card {
            display: none;
          }

          .trusted-by {
            margin-top: 60px;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }
          
          .stats-row {
            flex-direction: column;
            gap: 30px;
          }
          
          .company-logos {
            gap: 20px;
          }
          
          .company-logo {
            font-size: 0.8rem;
            padding: 12px 20px;
          }
        }
      `}</style>
    </>
  );
};

export default AdmyBrandHero;