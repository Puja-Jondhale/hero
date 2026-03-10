import React from "react";
import "./SolarSolutions.css";

function SolarSolutions() {
  return (
    <section className="solar-solutions">
      <div className="solutions-overlay">
        <div className="solar-header">
          <h1>Our Solar Solutions</h1>
          <p>
            There are many significant benefits to installing residential
            solar panels on your home's roof.
          </p>
        </div>

        <div className="solar-cards">

          <div className="solar-card">
            <h3>Residential Solar Systems</h3>
            <p>
              Power your home with clean energy, cut electricity bills, and
              enjoy long-term savings with reliable solar panels.
            </p>
            <button>Explore Now</button>
          </div>

          <div className="solar-card">
            <h3>Commercial Solar Panels</h3>
            <p>
              Reduce business costs, boost sustainability, and make your
              company future-ready with efficient solar solutions.
            </p>
            <button>Explore Now</button>
          </div>

          <div className="solar-card">
            <h3>Solar Battery Storage</h3>
            <p>
              Store extra energy for use anytime, ensuring backup during
              outages and greater energy independence.
            </p>
            <button>Explore Now</button>
          </div>

          <div className="solar-card">
            <h3>Maintenance and Support</h3>
            <p>
              Keep your system performing at its best with regular monitoring,
              servicing, and expert assistance.
            </p>
            <button>Explore Now</button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default SolarSolutions;