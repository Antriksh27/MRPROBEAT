"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Footer() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Staggered cinematic reveal of the sign-off text with glow
      gsap.fromTo(".footer-final span", {
        opacity: 0.05,
        y: 10,
        textShadow: "0px 0px 0px rgba(255,255,255,0)"
      }, {
        opacity: 1,
        y: 0,
        color: "#ffffff",
        textShadow: "0px 0px 40px rgba(255,255,255,0.8)",
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%", // Starts animating as soon as it enters the viewport
          end: "bottom 95%", // Reaches full brightness just before hitting bottom
          scrub: 1.5,
        }
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      // Fallback for reduced motion
      gsap.set(".footer-final span", { opacity: 1, y: 0, color: "#ffffff", textShadow: "0px 0px 20px rgba(255,255,255,0.5)" });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <footer className="footer-section" ref={sectionRef}>
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        
        <div className="footer-links">
          <a href="#" className="footer-link">Instagram</a>
          <a href="#" className="footer-link">YouTube</a>
          <a href="#" className="footer-link">Media Kit Download</a>
        </div>
        
      </div>

      {/* Massive Cinematic Sign-Off */}
      <div className="footer-final-wrapper">
        <div className="footer-final" ref={textRef}>
          <span>See You</span>
          <span>Under</span>
          <span>The Lights.</span>
        </div>
      </div>
      
    </footer>
  );
}
