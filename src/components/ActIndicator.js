"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ACTS = [
  { id: "act-1", title: "ACT I / SILENCE" },
  { id: "act-2", title: "ACT II / ORIGIN" },
  { id: "act-3", title: "ACT III / ENERGY" },
  { id: "act-4", title: "ACT IV / MOMENTUM" },
  { id: "act-5", title: "ACT V / CONNECTION" },
  { id: "act-6", title: "ACT VI / ENCORE" }
];

export default function ActIndicator() {
  const textRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    let triggers = [];

    // Slight delay to ensure DOM is fully rendered for ScrollTrigger calculation
    const timeout = setTimeout(() => {
      ACTS.forEach((act) => {
        const el = document.getElementById(act.id);
        if (el) {
          const trigger = ScrollTrigger.create({
            trigger: el,
            start: "top 60%",
            end: "bottom 40%",
            onEnter: () => updateAct(act.title),
            onEnterBack: () => updateAct(act.title),
          });
          triggers.push(trigger);
        }
      });
    }, 500);

    const updateAct = (title) => {
      if (!textRef.current || textRef.current.innerText === title) return;
      
      gsap.to(textRef.current, {
        opacity: 0,
        y: 10,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          textRef.current.innerText = title;
          gsap.to(textRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "back.out(1.7)"
          });
        }
      });
    };

    return () => {
      clearTimeout(timeout);
      triggers.forEach(t => t.kill());
    };
  }, [mounted]);

  return (
    <div className="act-indicator">
      <div className="act-indicator-text" ref={textRef}>
        ACT I / SILENCE
      </div>
    </div>
  );
}
