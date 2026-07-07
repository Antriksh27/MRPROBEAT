"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

import Odometer from "./Odometer";

export default function Momentum() {
  const sectionRef = useRef(null);
  const eventsRef = useRef(null);
  const countriesRef = useRef(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Animate stat blocks upward
      gsap.from(".stat-block", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.4,
        ease: "back.out(1.7)"
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(".stat-block", { opacity: 1, y: 0 });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <section id="act-4" className="momentum-section" ref={sectionRef}>
      <div className="stats-container">
        <div className="stat-block">
          <div className="stat-number">
            <Odometer value="500+" />
          </div>
          <div className="stat-label">Live Events</div>
        </div>
        
        <div className="stat-block">
          <div className="stat-number">
            <Odometer value="10+" />
          </div>
          <div className="stat-label">Countries</div>
        </div>
      </div>
    </section>
  );
}
