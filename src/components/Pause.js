"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Pause({ quote = null, height = "100vh" }) {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    if (!quote) return;

    let mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(textRef.current, {
        opacity: 0,
        y: 40
      }, {
        opacity: 1,
        y: 0,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "center center",
          scrub: 1
        }
      });
    });
    
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(textRef.current, { opacity: 1, y: 0 });
    });

    return () => mm.revert();
  }, [quote]);

  return (
    <section className="pause-section" ref={sectionRef} style={{ minHeight: height }}>
      {quote && (
        <div className="pause-quote-container">
          <h3 className="pause-quote" ref={textRef}>
            {quote}
          </h3>
        </div>
      )}
    </section>
  );
}
