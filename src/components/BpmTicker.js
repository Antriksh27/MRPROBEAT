"use client";

import { useState, useEffect } from "react";

export default function BpmTicker() {
  const [bpm, setBpm] = useState(120);

  useEffect(() => {
    let currentBpm = 120;
    let targetBpm = 120;

    const pickNewTarget = () => {
      // Fluctuate between 84 and 132 BPM
      targetBpm = Math.floor(Math.random() * (132 - 84 + 1)) + 84;
    };

    const updateBpm = () => {
      if (currentBpm < targetBpm) {
        currentBpm++;
      } else if (currentBpm > targetBpm) {
        currentBpm--;
      }
      
      setBpm(currentBpm);

      if (currentBpm === targetBpm) {
        pickNewTarget();
      }
    };

    pickNewTarget();
    // 200ms per tick keeps the fluctuation ambient and restrained
    const interval = setInterval(updateBpm, 200); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-bpm">
      {bpm} BPM
    </div>
  );
}
