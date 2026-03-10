import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="overlay">
        <div className="text-animation">
          <p className="tag">Utility prices have steadily increased</p>

          <h1>
            Energy Saving <br /> Renewable Solar
          </h1>

          <p className="desc">
            We have become a preferred partner to leading biofuel refiners,
            major oil companies, blenders, retailers, and other commodity companies.
          </p>

          <button className="quote">Get a Free Quote</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;