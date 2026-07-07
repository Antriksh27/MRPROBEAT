"use client";

import { useState, useEffect, useRef } from "react";

const VENUES = [
  { id: 1, x: 48, y: 35, venue: "Amnesia", country: "Spain", img: "https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=600&auto=format&fit=crop" },
  { id: 2, x: 52, y: 32, venue: "Berghain", country: "Germany", img: "https://images.unsplash.com/photo-1558369178-64560e22c070?q=80&w=600&auto=format&fit=crop" },
  { id: 3, x: 22, y: 40, venue: "Brooklyn Mirage", country: "USA", img: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=600&auto=format&fit=crop" },
  { id: 4, x: 75, y: 55, venue: "Zouk", country: "Singapore", img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop" },
  { id: 5, x: 33, y: 65, venue: "Green Valley", country: "Brazil", img: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=600&auto=format&fit=crop" }
];

export default function Connection() {
  const [activePin, setActivePin] = useState(1);
  const sectionRef = useRef(null);

  useEffect(() => {
    // Automatically cycle through the venues every 3 seconds
    const interval = setInterval(() => {
      setActivePin((prev) => {
        const nextId = prev + 1;
        return nextId > VENUES.length ? 1 : nextId;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="act-5" className="global-reach-section" ref={sectionRef}>
      <div className="map-wrapper">
        {/* Massive Abstract Energy Curves */}
        <svg className="world-map-svg abstract-curves" viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M-100,250 C 200,500 800,0 1100,250" strokeWidth="1" />
          <path d="M-100,150 C 300,-100 700,600 1100,150" strokeWidth="2" />
          <path d="M-100,350 C 400,600 600,-100 1100,350" strokeWidth="1" />
          <path d="M 200,-100 C 500,250 500,250 800,600" strokeWidth="0.5" />
        </svg>

        {VENUES.map((venue) => (
          <div 
            key={venue.id}
            className={`map-pin ${activePin === venue.id ? 'active' : ''}`}
            style={{ left: `${venue.x}%`, top: `${venue.y}%` }}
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
