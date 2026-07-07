"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const canvasRef = useRef(null);
  const headRef = useRef(null);
  const [ripples, setRipples] = useState([]);
  
  // High-performance mutable state (bypasses React renders)
  const mouse = useRef({ x: -100, y: -100 });
  const history = useRef([]);
  const rAF = useRef(null);
  
  useEffect(() => {
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;

    const updatePosition = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleClick = (e) => {
      const newRipple = { id: Date.now() + Math.random(), x: e.clientX, y: e.clientY };
      setRipples((prev) => [...prev, newRipple]);
      setTimeout(() => {
        setRipples((prev) => prev.filter(r => r.id !== newRipple.id));
      }, 600); // Duration matches animation
    };

    window.addEventListener("mousemove", updatePosition);
    window.addEventListener("mousedown", handleClick);

    let time = 0;

    const render = () => {
      time += 0.15; // Oscillation speed
      const now = Date.now();
      const currentMouse = mouse.current;
      
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      
      // Match canvas to window size
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Add current position
      history.current.push({ x: currentMouse.x, y: currentMouse.y, time: now });
      
      // Keep only points from the last 1000ms
      history.current = history.current.filter(p => now - p.time < 1000);
      
      if (history.current.length > 1) {
        for (let i = 1; i < history.current.length; i++) {
          const point = history.current[i];
          const prevPoint = history.current[i - 1];
          
          // Age (0 is brand new, 1 is about to die)
          const ageRatio = (now - point.time) / 1000;
          
          // Dampen amplitude as it ages to settle the tail
          const dampening = Math.max(0, 1 - ageRatio);
          const amplitude = 15 * dampening; 
          const frequency = 0.5;
          const wave = Math.sin(time + i * frequency) * amplitude;
          
          // Calculate normal vector for perpendicular oscillation
          let nx = 0, ny = 1;
          const dx = point.x - prevPoint.x;
          const dy = point.y - prevPoint.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist > 0) {
            nx = -dy / dist;
            ny = dx / dist;
          }
          
          // Apply oscillation
          const oscX = point.x + nx * wave;
          const oscY = point.y + ny * wave;
          
          const prevOscX = prevPoint.oscX || prevPoint.x;
          const prevOscY = prevPoint.oscY || prevPoint.y;
          
          // Store for the next iteration to connect lines properly
          point.oscX = oscX;
          point.oscY = oscY;

          // Draw the fading segment
          ctx.beginPath();
          ctx.moveTo(prevOscX, prevOscY);
          ctx.lineTo(oscX, oscY);
          ctx.strokeStyle = `rgba(242, 240, 235, ${0.5 * (1 - ageRatio)})`;
          ctx.lineWidth = 1.5;
          ctx.lineCap = "round";
          ctx.stroke();
        }
      }

      // Update simple head div
      if (headRef.current) {
        headRef.current.style.transform = `translate(${currentMouse.x}px, ${currentMouse.y}px)`;
      }

      rAF.current = requestAnimationFrame(render);
    };

    rAF.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("mousedown", handleClick);
      cancelAnimationFrame(rAF.current);
    };
  }, []);

  return (
    <>
      <canvas 
        ref={canvasRef} 
        className="resonance-trail"
      />

      <div ref={headRef} className="cursor-head" />

      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="cursor-membrane"
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`
          }}
        />
      ))}
    </>
  );
}
