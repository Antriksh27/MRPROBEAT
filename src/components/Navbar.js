"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const SECTIONS = [
  { id: 'act-1', label: 'Silence' },
  { id: 'act-2', label: 'Origin' },
  { id: 'act-3', label: 'Energy' },
  { id: 'act-4', label: 'Momentum' },
  { id: 'act-5', label: 'Connection' },
  { id: 'act-6', label: 'Encore' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('act-1');
  
  const pathRef = useRef(null);
  const rAF = useRef(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Intersection Observer for active section tracking
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -20% 0px",
      threshold: [0.1, 0.5, 0.9]
    };

    const observer = new IntersectionObserver((entries) => {
      let activeId = null;
      let maxIntersection = 0;

      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > maxIntersection) {
          maxIntersection = entry.intersectionRatio;
          activeId = entry.target.id;
        }
      });

      if (activeId) {
        setActiveSection(activeId);
      }
    }, observerOptions);

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  // Audio Signal Physics Loop
  useEffect(() => {
    const activeIndex = SECTIONS.findIndex(s => s.id === activeSection);
    const width = 150;
    const spacing = width / (SECTIONS.length - 1); // 30px

    const render = () => {
      timeRef.current += 0.03; // Very slow breathing
      const time = timeRef.current;
      
      if (pathRef.current) {
        let d = "M 0 20 ";
        
        for (let x = 0; x <= width; x += 2) {
          // 1. Base breathing sine wave (very subtle)
          const baseWave = Math.sin(x * 0.05 - time) * 1.5;
          
          // 2. Active section peak
          let activePeak = 0;
          const activeX = activeIndex * spacing;
          const dist = Math.abs(x - activeX);
          
          if (dist < spacing) {
            // Active peak oscillates slightly to feel alive
            const peakHeight = 8 + Math.sin(time * 2.5) * 2;
            // Smooth bell curve falloff
            const influence = Math.cos((dist / spacing) * (Math.PI / 2));
            activePeak = -influence * peakHeight; // Negative Y pulls the line UP
          }
          
          const y = 20 + baseWave + activePeak;
          d += `L ${x} ${y} `;
        }
        
        pathRef.current.setAttribute('d', d);
      }

      rAF.current = requestAnimationFrame(render);
    };

    rAF.current = requestAnimationFrame(render);

    return () => cancelAnimationFrame(rAF.current);
  }, [activeSection]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      // Trigger cinematic grayscale flash on body
      document.body.classList.remove('nav-flash');
      void document.body.offsetWidth; // Reflow
      document.body.classList.add('nav-flash');

      setTimeout(() => {
        document.body.classList.remove('nav-flash');
      }, 600);

      window.scrollTo({
        top: el.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        
        <Link href="/" className="navbar-logo">
          MrProbeat
        </Link>

        {/* Continuous Audio Signal Navigation */}
        <div className="navbar-audio-signal" role="navigation" aria-label="Main Navigation">
          <svg width="150" height="40" viewBox="0 0 150 40" className="audio-signal-svg">
            <path 
              ref={pathRef} 
              fill="none" 
              stroke="var(--text-primary)" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
            {/* Subtle glow behind the active peak */}
            <circle 
              cx={SECTIONS.findIndex(s => s.id === activeSection) * 30} 
              cy="20" 
              r="12" 
              fill="var(--accent-color)" 
              opacity="0.15" 
              style={{ transition: 'cx 0.6s var(--ease-decay)' }}
            />
          </svg>
          
          {/* Clickable Overlay Regions */}
          <div className="audio-signal-overlay">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={(e) => handleNavClick(e, section.id)}
                className="audio-signal-hitbox"
                aria-label={`Scroll to ${section.label}`}
                title={section.label}
              >
                <span className="sr-only">{section.label}</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </nav>
  );
}
