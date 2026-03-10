import React from "react";
import "./Trusted.css";

const TrustedSection = () => {

  const brands = [
    "g.print",
    "AOLmusic",
    "TRU-TEST",
    "PSEG",
    "Western Digital",
    "Master-G",
  ];

  return (
    <section className="trusted-section">

      <div className="trusted-container">

        <h2 className="trusted-title">
          Trusted for Quality and Performance
        </h2>

        <div className="brand-marquee">

          <div className="brand-track">

            {[...brands, ...brands].map((brand, index) => (
              <div className="brand-card" key={index}>
                {brand}
              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default TrustedSection;