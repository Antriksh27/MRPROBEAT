"use client";

import { useEffect, useState } from 'react';
import BpmTicker from './BpmTicker';
import Atmosphere from './Atmosphere';

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    // Trigger once on mount to handle initial scroll position correctly
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="act-1" className={`hero ${scrolled ? 'hero-scrolled' : ''}`}>
      {/* Background Image */}
      <div className="hero-video-wrapper">
        <img 
          className="hero-video"
          src="/Hero_bg.png"
          alt="MrProbeat Hero Background"
          decoding="async"
        />
      </div>
      
      {/* Stage Lighting & Haze Physics */}
      <div className="hero-stage-lights"></div>
      <Atmosphere />
      
      {/* Cinematic Overlays */}
      <div className="hero-light-sweep"></div>
      <div className="hero-overlay grain"></div>
      <div className="hero-overlay vignette"></div>
      
      {/* Main Content (Difference Blend Mode) */}
      <div className="hero-content">
        <h1 className="hero-title">MRPROBEAT</h1>
        <div className="hero-subtitle">
          <span>Percussionist</span>
          <span>/</span>
          <span>DJ</span>
          <span>/</span>
          <span>Live Performer</span>
        </div>
      </div>

      {/* Bottom Interface */}
      <div className="hero-bottom">
        <BpmTicker />
        
        <div className="hero-scroll">
          <span className="hero-scroll-text">Scroll</span>
          <div className="scroll-line">
            <div className="scroll-dot"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
