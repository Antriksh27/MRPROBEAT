"use client";

import { useState } from "react";

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Reset after 3 seconds for demonstration
    setTimeout(() => {
      setSubmitted(false);
      e.target.reset();
    }, 3000);
  };

  return (
    <section id="act-6" className="booking-section section">
      <div className="booking-layout-wrapper">
        
        {/* Massive Typography Background */}
        <div className="booking-typography-layer">
          <h2 className="booking-massive-title">
            Book<br/>The Next<br/>Performance
          </h2>
        </div>

        {/* Overlapping Setlist Form Side */}
        <div className="booking-form-layer">
          <div className={`setlist-paper ${submitted ? 'slammed' : ''}`}>
            <form className="booking-form" onSubmit={handleSubmit}>
              
              <div className="form-group">
                <label className="form-label">Name / Promoter</label>
                <input type="text" className="form-input" required />
              </div>

              <div className="grid">
                <div className="col-span-12 col-span-6-md">
                  <div className="form-group">
                    <label className="form-label">Event Type</label>
                    <input type="text" className="form-input" placeholder="Club, Festival..." required />
                  </div>
                </div>
                <div className="col-span-12 col-span-6-md">
                  <div className="form-group">
                    <label className="form-label">Date</label>
                    <input type="text" className="form-input" placeholder="DD / MM / YYYY" required />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">City &amp; Country</label>
                <input type="text" className="form-input" required />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-textarea" placeholder="Provide venue details and estimated capacity..."></textarea>
              </div>

              <div className="form-footer">
                <span className="handwritten-label">Request Your Date</span>
                <button type="submit" className="submit-btn" disabled={submitted}>
                  Submit Request
                </button>
              </div>
              
              {/* Submission Stamp */}
              <div className={`stamp ${submitted ? 'visible' : ''}`}>
                Submitted
              </div>
              
            </form>
          </div>
        </div>
        
      </div>
    </section>
  );
}
