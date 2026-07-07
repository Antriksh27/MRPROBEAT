"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Odometer({ value }) {
  const containerRef = useRef(null);
  const targetString = String(value);
  const chars = targetString.split('');

  // 0-9 repeated 3 times to allow for a long cinematic spin before settling
  const sequence = Array.from({ length: 30 }, (_, i) => i % 10);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // useGSAP automatically scopes selectors to containerRef
      const columns = gsap.utils.toArray('.odometer-column-inner');
      
      columns.forEach((col, index) => {
        const char = col.dataset.target;
        const targetDigit = parseInt(char, 10);
        
        // Land on the target digit in the final set of 10
        const finalIndex = 20 + targetDigit;
        
        // Using percentages based on the total number of items in the column
        const itemHeightPct = 100 / sequence.length;
        const targetY = -(finalIndex * itemHeightPct) + "%";

        gsap.fromTo(col, 
          { y: "0%" }, 
          {
            y: targetY,
            duration: 1.5 + (index * 0.2), // Much faster and snappier
            ease: "power2.out", // Smooth deceleration
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 90%", // Trigger slightly earlier
              toggleActions: "play none none none"
            }
          }
        );
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      // Just snap to the final position instantly
      const columns = gsap.utils.toArray('.odometer-column-inner');
      columns.forEach((col) => {
        const targetDigit = parseInt(col.dataset.target, 10);
        const finalIndex = 20 + targetDigit;
        const itemHeightPct = 100 / sequence.length;
        gsap.set(col, { y: -(finalIndex * itemHeightPct) + "%" });
      });
    });

    return () => mm.revert();
  }, { scope: containerRef, dependencies: [value, sequence.length] });

  return (
    <span 
      ref={containerRef} 
      className="odometer-container" 
      style={{ 
        display: "inline-flex", 
        overflow: "hidden", 
        height: "1em", 
        lineHeight: "1",
        verticalAlign: "bottom"
      }}
    >
      {chars.map((char, i) => {
        if (isNaN(parseInt(char))) {
          // Static character (e.g. '+')
          return <span key={i} style={{ height: "1em", display: "inline-block" }}>{char}</span>;
        }
        
        // Rolling number column
        return (
          <span key={i} className="odometer-column" style={{ display: "inline-block", overflow: "hidden", height: "1em", verticalAlign: "bottom" }}>
            <span 
              className="odometer-column-inner" 
              data-target={char}
              style={{ display: "block", willChange: "transform" }}
            >
              {sequence.map((d, j) => (
                <span key={j} style={{ height: "1em", display: "flex", alignItems: "center", justifyContent: "center" }}>{d}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
