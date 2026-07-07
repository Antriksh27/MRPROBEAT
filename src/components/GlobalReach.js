"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const VENUES = [
  { id: 1, x: 48, y: 35, venue: "Amnesia", country: "Spain", img: "https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=600&auto=format&fit=crop" },
  { id: 2, x: 52, y: 32, venue: "Berghain", country: "Germany", img: "https://images.unsplash.com/photo-1558369178-64560e22c070?q=80&w=600&auto=format&fit=crop" },
  { id: 3, x: 22, y: 40, venue: "Brooklyn Mirage", country: "USA", img: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=600&auto=format&fit=crop" },
  { id: 4, x: 75, y: 55, venue: "Zouk", country: "Singapore", img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop" },
  { id: 5, x: 33, y: 65, venue: "Green Valley", country: "Brazil", img: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=600&auto=format&fit=crop" }
];

export default function GlobalReach() {
  const sectionRef = useRef(null);
  const eventsRef = useRef(null);
  const countriesRef = useRef(null);
  const [activePin, setActivePin] = useState(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Animate stats upward and count up
      gsap.from(".stat-block", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.4, /* Increased stagger for separation */
        ease: "back.out(1.7)" /* Sharp overshoot settling */
      });

      // Counting animation
      gsap.to(eventsRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        innerHTML: 500,
        duration: 2,
        snap: { innerHTML: 1 },
        ease: "power2.out"
      });

      gsap.to(countriesRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        innerHTML: 10,
        duration: 2,
        snap: { innerHTML: 1 },
        ease: "power2.out"
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      eventsRef.current.innerHTML = "500";
      countriesRef.current.innerHTML = "10";
      gsap.set(".stat-block", { opacity: 1, y: 0 });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <section id="global-reach" className="global-reach-section" ref={sectionRef}>
      
      <div className="stats-container">
        <div className="stat-block">
          <div className="stat-number">
            <span ref={eventsRef}>0</span>+
          </div>
          <div className="stat-label">Live Events</div>
        </div>
        
        <div className="stat-block">
          <div className="stat-number">
            <span ref={countriesRef}>0</span>+
          </div>
          <div className="stat-label">Countries</div>
        </div>
      </div>

      <div className="map-wrapper">
        {/* Minimal Line Art World Map SVG */}
        <svg className="world-map-svg" viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg">
          <path d="M150,150 Q200,100 250,180 T300,200 T400,150 T450,220 T500,100 T550,150 T650,120 T750,250 T800,200 T850,300 T900,250" strokeWidth="2" />
          <path d="M200,250 Q250,300 300,450 T350,350 T400,400" strokeWidth="2" />
          <path d="M450,250 Q500,350 550,450 T600,300 T700,400" strokeWidth="2" />
          <path d="M750,350 Q800,450 850,400 T950,450" strokeWidth="2" />
          <path d="M250,150 Q300,100 350,150" strokeWidth="2" />
          <path d="M500,150 Q550,100 600,150" strokeWidth="2" />
        </svg>

        {VENUES.map((venue) => (
          <div 
            key={venue.id}
            className="map-pin"
            style={{ left: `${venue.x}%`, top: `${venue.y}%` }}
            onClick={() => setActivePin(activePin === venue.id ? null : venue.id)}
          >
            <div className={`venue-card ${activePin === venue.id ? 'visible' : ''}`}>
              <img src={venue.img} alt={venue.venue} className="venue-card-img" loading="lazy" decoding="async" />
              <div className="venue-card-title">{venue.venue}</div>
              <div className="venue-card-country">{venue.country}</div>
            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
}
