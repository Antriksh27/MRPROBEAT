"use client";

import { useEffect, useRef } from "react";

export default function Atmosphere() {
  const canvasRef = useRef(null);
  const rAF = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", handleResize);

    // Particle System (Microscopic dust)
    const particleCount = 120;
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.2 + 0.3, // 0.3px to 1.5px
        speedY: -(Math.random() * 0.2 + 0.1), // Float up very slowly
        driftX: Math.random() * Math.PI * 2, // Starting phase for horizontal drift
        driftSpeed: (Math.random() * 0.01) + 0.005,
        baseOpacity: Math.random() * 0.3, // Max baseline opacity
        pulseSpeed: (Math.random() * 0.015) + 0.005,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // Volumetric Haze (Massive soft gradients moving slowly)
    const hazeCount = 4;
    const hazes = [];
    for (let i = 0; i < hazeCount; i++) {
      hazes.push({
        x: Math.random() * width,
        y: Math.random() * (height * 0.5), // Concentrate haze slightly higher
        radius: (Math.random() * 400) + 400, // 400px to 800px massive radius
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2,
        speedX: (Math.random() * 0.001) + 0.0005, // Almost imperceptible roaming
        speedY: (Math.random() * 0.002) + 0.001,
        baseOpacity: (Math.random() * 0.02) + 0.01, // Ultra low opacity (0.01 to 0.03)
      });
    }

    let time = 0;

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // Render Volumetric Haze
      hazes.forEach(haze => {
        haze.phaseX += haze.speedX;
        haze.phaseY += haze.speedY;
        
        // Gentle roaming
        const hx = haze.x + Math.sin(haze.phaseX) * 300;
        const hy = haze.y + Math.cos(haze.phaseY) * 200;

        const grad = ctx.createRadialGradient(hx, hy, 0, hx, hy, haze.radius);
        grad.addColorStop(0, `rgba(242, 240, 235, ${haze.baseOpacity})`);
        grad.addColorStop(1, `rgba(242, 240, 235, 0)`);
        
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(hx, hy, haze.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render Dust Particles
      ctx.fillStyle = "rgba(242, 240, 235, 1)";
      particles.forEach(p => {
        // Move Y
        p.y += p.speedY;
        if (p.y < -20) p.y = height + 20; // Loop vertically
        
        // Drift X
        p.driftX += p.driftSpeed;
        const currentX = p.x + Math.sin(p.driftX) * 30; // Drift 30px left/right

        // Pulse Opacity (fade in and out of the "light")
        p.pulsePhase += p.pulseSpeed;
        let currentOp = p.baseOpacity + Math.sin(p.pulsePhase) * 0.4;
        currentOp = Math.max(0, Math.min(0.5, currentOp));

        // Draw
        ctx.globalAlpha = currentOp;
        ctx.beginPath();
        ctx.arc(currentX, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      
      ctx.globalAlpha = 1.0; // Reset
      rAF.current = requestAnimationFrame(render);
    };

    rAF.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(rAF.current);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="hero-atmosphere"
    />
  );
}
