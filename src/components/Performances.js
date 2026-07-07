"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const PERFORMANCE_DATA = [
  { id: 1, year: "2025", title: "Ibiza Closing", venue: "Amnesia", location: "Ibiza, Spain", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2000&auto=format&fit=crop" },
  { id: 2, year: "2024", title: "Underground", venue: "Berghain", location: "Berlin, Germany", img: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=2000&auto=format&fit=crop" },
  { id: 3, year: "2024", title: "Mainstage", venue: "Tomorrowland", location: "Boom, Belgium", img: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2000&auto=format&fit=crop" },
  { id: 4, year: "2023", title: "Warehouse", venue: "Printworks", location: "London, UK", img: "https://images.unsplash.com/photo-1545128485-c400e7702796?q=80&w=2000&auto=format&fit=crop" },
];

export default function Performances() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      // Desktop: Quote transition into Cinematic Wipe sequence
      const cards = gsap.utils.toArray('.performance-card');
      const images = gsap.utils.toArray('.performance-image');
      
      const quoteScrollDistance = window.innerHeight * 1.5;
      const wipeDistancePerCard = window.innerWidth;
      const totalWipeDistance = wipeDistancePerCard * (cards.length - 1);
      const totalScrollDistance = quoteScrollDistance + totalWipeDistance;

      // Set initial states for scenes
      // Scene 0 stays at xPercent: 0, zIndex: 1
      // Scene 1, 2, 3 start at xPercent: 100, zIndex: 2, 3, 4
      gsap.set(cards, { 
        xPercent: (i) => i === 0 ? 0 : 100,
        zIndex: (i) => i + 1
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${totalScrollDistance}`,
          invalidateOnRefresh: true,
        }
      });

      // Calculate relative durations
      const quoteDuration = quoteScrollDistance / totalScrollDistance;
      const wipeDurationTotal = totalWipeDistance / totalScrollDistance;
      const wipeDurationPerCard = wipeDurationTotal / (cards.length - 1);

      // Phase 1: Quote Reveal
      tl.to('.quote-text span', {
        letterSpacing: "6vw",
        opacity: 0,
        scale: 1.5,
        duration: quoteDuration,
        ease: "power2.inOut"
      }, 0);

      tl.to('.quote-reveal-overlay', {
        opacity: 0,
        duration: quoteDuration * 0.8,
        ease: "power2.inOut"
      }, quoteDuration * 0.2);

      // Make the first card active immediately after quote clears
      tl.call(() => {
        cards.forEach(c => c.classList.remove('active'));
        cards[0].classList.add('active');
      }, [], quoteDuration);

      // Phase 2: Cinematic Wipes
      let currentTime = quoteDuration;
      
      for (let i = 0; i < cards.length - 1; i++) {
        const currentCard = cards[i];
        const nextCard = cards[i + 1];
        const currentImage = images[i];
        const nextImage = images[i + 1];
        
        // Push the current card back and to the left
        tl.to(currentCard, {
          xPercent: -50,
          scale: 0.9,
          ease: "none",
          duration: wipeDurationPerCard,
        }, currentTime);
        
        // Slide the next card over it perfectly
        tl.to(nextCard, {
          xPercent: 0,
          ease: "none",
          duration: wipeDurationPerCard,
        }, currentTime);

        // Update active class during the crossover
        tl.call(() => {
          cards.forEach(c => c.classList.remove('active'));
          nextCard.classList.add('active');
        }, [], currentTime + (wipeDurationPerCard / 2));

        currentTime += wipeDurationPerCard;
      }
    });

    mm.add("(max-width: 767px), (prefers-reduced-motion: reduce)", () => {
      // Mobile or Reduced Motion: Vertical scroll animations
      const cards = gsap.utils.toArray('.performance-card');
      
      // We still want the quote to reveal on mobile if possible, but simpler
      gsap.to('.quote-text span', { 
        scrollTrigger: {
          trigger: '.quote-reveal-overlay',
          start: "top -20%",
          end: "bottom top",
          scrub: 1
        },
        letterSpacing: "4vw", 
        opacity: 0 
      });
      gsap.to('.quote-reveal-overlay', { 
        scrollTrigger: {
          trigger: '.quote-reveal-overlay',
          start: "top -30%",
          end: "bottom top",
          scrub: 1
        },
        opacity: 0,
        pointerEvents: "none"
      });
      
      cards.forEach((card) => {
        gsap.fromTo(card,
          { opacity: 0.2, scale: 0.95 },
          {
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              end: "center center",
              scrub: true,
              onToggle: (self) => {
                if (self.isActive) {
                  cards.forEach(c => c.classList.remove('active'));
                  card.classList.add('active');
                }
              }
            },
            opacity: 1,
            scale: 1,
          }
        );
      });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <section id="act-3" className="performances-section" ref={sectionRef}>
      
      {/* Cinematic Quote Gateway Overlay */}
      <div className="quote-reveal-overlay">
        <h2 className="quote-text">
          <span>RHYTHM IS NOT HEARD.</span>
          <span>IT IS FELT.</span>
        </h2>
      </div>

      {/* Absolute overlay title so it sits cleanly outside the gallery flow */}
      <div className="performances-title-overlay">
        <h2 className="section-title">Reel</h2>
      </div>

      <div className="performances-scroll-wrapper">
        <div className="performances-scroll-container" ref={containerRef}>
          {PERFORMANCE_DATA.map((perf, index) => (
            <div 
              key={perf.id} 
              data-id={perf.id}
              className={`performance-card ${index === 0 ? 'active' : ''}`}
            >
              <div className="performance-image-wrapper">
                <img src={perf.img} alt={perf.title} className="performance-image" loading="lazy" decoding="async" />
                
                {/* Cinematic Editorial Overlay */}
                <div className="performance-editorial">
                  <div className="editorial-top">
                    <span className="editorial-year">{perf.year}</span>
                    <span className="editorial-location">{perf.location}</span>
                  </div>
                  <div className="editorial-bottom">
                    <h3 className="editorial-title">{perf.title}</h3>
                    <p className="editorial-venue">{perf.venue}</p>
                  </div>
                </div>

                {/* Hover Play Button */}
                <div className="play-button">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
