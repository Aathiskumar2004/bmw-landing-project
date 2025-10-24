import React from "react";
import background from '../assets/bmw logo.jpg';

function HeroSection() {
  return (
    <section className="hero-section" id="home" style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>
      <div className="hero-bg"></div> {/* Background layer */}
      <div className="hero-content">
        <h1>
          GET EXPERIENCE OF <br />
          <span>LUXURY CAR</span>
        </h1>
        <p style={{ marginTop: "15px", maxWidth: "480px", color: "#ccc" }}>
          Drive the finest BMWs crafted for performance, innovation, and class. Find your dream car today.
        </p>

        <div className="hero-btns">
          <button>Explore Models</button>
          <button style={{ backgroundColor: "white", border: "1px solid white" }}>Learn More</button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
