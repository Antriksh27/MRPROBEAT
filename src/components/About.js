"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function About() {
  const sectionRef = useRef(null);
  const pinContainerRef = useRef(null);
  
  // Layer refs
  const statement1LayerRef = useRef(null);
  const statement2LayerRef = useRef(null);
  const storyLayerRef = useRef(null);
  const imageLayerRef = useRef(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      // Set intrinsic centering safely via GSAP, bypassing CSS matrix bugs
      gsap.set([statement1LayerRef.current, statement2LayerRef.current, storyLayerRef.current, imageLayerRef.current], {
        xPercent: -50,
        yPercent: -50
      });

      // Initial state with deeper Y offsets for more prominent rise
      gsap.set(statement1LayerRef.current, { y: "0vh", opacity: 1 });
      gsap.set(statement2LayerRef.current, { y: "25vh", opacity: 0 }); // Deeper start
      gsap.set(storyLayerRef.current, { y: "25vh", opacity: 0 }); // Deeper start
      gsap.set(imageLayerRef.current, { y: "40vh", opacity: 0 }); // Deeper start

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: pinContainerRef.current, 
          start: "top top",
          end: "+=500%", // Reduced slightly so it doesn't drag too long
          scrub: 0.5, // Reduced friction/lag drastically
        }
      });

      // 1. First Title scrolls up and fades out
      tl.to(statement1LayerRef.current, {
        y: "-30vh",
        opacity: 0,
        duration: 1,
        ease: "power1.inOut"
      });

      // 2. Second Title fades in and up
      tl.to(statement2LayerRef.current, {
        y: "0vh",
        opacity: 1,
        duration: 1,
        ease: "power1.out"
      });

      // Second Title drifts slowly (removes the "stuck" feeling)
      tl.to(statement2LayerRef.current, { 
        y: "-5vh",
        duration: 0.8,
        ease: "none"
      });

      // Second Title scrolls out
      tl.to(statement2LayerRef.current, {
        y: "-30vh",
        opacity: 0,
        duration: 1,
        ease: "power1.in"
      });

      // 3. Paragraph fades in and up
      tl.to(storyLayerRef.current, {
        y: "0vh",
        opacity: 1,
        duration: 1.2,
        ease: "power1.out"
      });

      // Paragraph drifts slowly while reading (removes the "stuck" feeling)
      tl.to(storyLayerRef.current, { 
        y: "-15vh",
        duration: 2,
        ease: "none" 
      });

      // Paragraph fades out and up much higher so bottom reaches center
      tl.to(storyLayerRef.current, {
        y: "-45vh",
        opacity: 0,
        duration: 1.5,
        ease: "power1.in"
      });

      // 4. Image fades in from bottom
      tl.to(imageLayerRef.current, {
        y: "0vh",
        opacity: 1,
        duration: 2,
        ease: "power1.out"
      });

    });

    mm.add("(max-width: 767px), (prefers-reduced-motion: reduce)", () => {
      // Mobile or Reduced Motion: Vertical scroll animations
      const layers = [statement1LayerRef.current, statement2LayerRef.current, storyLayerRef.current, imageLayerRef.current];
      
      layers.forEach((layer) => {
        gsap.fromTo(layer, 
          { y: 40, opacity: 0 },
          {
            scrollTrigger: {
              trigger: layer,
              start: "top 85%",
            },
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out"
          }
        );
      });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <section id="act-2" className="about-section" ref={sectionRef}>
      <div className="about-pin-container" ref={pinContainerRef}>
        
        {/* Layer 1: First Statement */}
        <div className="about-layer" ref={statement1LayerRef}>
          <div className="about-statement">
            <span>Law</span>
            <span>Taught</span>
            <span>Discipline.</span>
          </div>
        </div>
        
        {/* Layer 2: Second Statement */}
        <div className="about-layer" ref={statement2LayerRef}>
          <div className="about-statement">
            <span className="text-muted">Rhythm</span>
            <span className="text-muted">Taught</span>
            <span className="text-muted">Freedom.</span>
          </div>
        </div>
        
        {/* Layer 3: Story Paragraph */}
        <div className="about-layer" ref={storyLayerRef}>
          <div className="about-story-container">
            <div className="about-story">
              <p>
                What began in the rigid structure of courtrooms and legal briefs eventually gave way to the undeniable pulse of the dancefloor. The transition wasn't an escape—it was an evolution.
              </p>
              <p>
                As a percussionist and DJ, the methodology remains the same: commanding the room, reading the crowd, and delivering an unforgettable argument. Only now, the language is universal.
              </p>
              <p>
                From underground sets to international stages, MrProbeat merges the precision of his past with the raw, rhythmic energy of live performance, creating an atmosphere that is felt long after the music stops.
              </p>
            </div>
          </div>
        </div>

        {/* Layer 4: Documentary Image */}
        <div className="about-layer" ref={imageLayerRef}>
          <div className="about-image-container">
            <img 
              src="/Screenshot 2026-07-07 124025.png" 
              alt="MrProbeat Performing Live" 
              className="about-image"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
