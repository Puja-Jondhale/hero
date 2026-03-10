import React from "react";
import "./Process.css";

const steps = [
  {
    title: "Free Consultation",
    desc: "Our experts assess your home or business energy needs, location, and budget to design a solar plan tailored just for you.",
    tags: ["Expert Guidance", "Energy Audit"]
  },
  {
    title: "Custom Design",
    desc: "We create a smart solar system layout that maximizes efficiency and blends seamlessly with your property.",
    tags: ["Smart Layout", "High Efficiency"]
  },
  {
    title: "Professional Installation",
    desc: "Certified technicians install your solar panels quickly while ensuring top-quality performance from day one.",
    tags: ["Hassle-Free Setup", "Certified Experts"]
  },
  {
    title: "Save & Enjoy",
    desc: "Once your system is live, you start lowering bills and enjoying clean renewable energy.",
    tags: ["Lower Bills", "Clean Energy"]
  }
];

function ProcessSection() {
  // Duplicate the cards to create an infinite loop effect
  const animatedSteps = [...steps, ...steps];

  return (
    <section className="process-section">
      <div className="container">
        <h2 className="process-title">Simple Process. Maximum Efficiency.</h2>
        <p className="process-subtitle">
          We make switching to solar easy with a clear, hassle-free process designed to save you time, money, and energy.
        </p>

        {/* Add animation wrapper */}
        <div className="process-cards-wrapper">
          <div className="process-cards">
            {animatedSteps.map(({ title, desc, tags }, index) => (
              <div key={index} className="process-card">
                <h3 className="process-card-title">{title}</h3>
                <p className="process-card-desc">{desc}</p>
                <div className="process-buttons">
                  {tags.map((tag, idx) => (
                    <button key={idx} className="process-btn">{tag}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default ProcessSection;