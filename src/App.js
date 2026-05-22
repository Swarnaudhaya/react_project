import React from "react";
import data from "./data/homepageData.json";

import Hero from "./Components/Hero";
import WhyChoose from "./Components/WhyChoose";
import Programmes from "./Components/Programmes";
import CampusLife from "./Components/CampusLife";
import ApplySection from "./Components/ApplySection";

import "./App.css";

function App() {
  return (
    <div className="pu-app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar__inner container">
          <div className="navbar__logo">
            <span className="navbar__logo-icon">🎓</span>
            <span className="navbar__logo-text">Presidency University</span>
          </div>
          <div className="navbar__links">
            <a href="#why">Why Us</a>
            <a href="#programmes">Programmes</a>
            <a href="#campus">Campus</a>
            <a href="#apply" className="navbar__apply-btn">Apply Now</a>
          </div>
        </div>
      </nav>

      {/* All Sections — data flows from JSON */}
      <Hero data={data.hero} />
      <WhyChoose data={data.whyChoose} />
      <Programmes data={data.programmes} />
      <CampusLife data={data.campus} />
      <ApplySection data={data.apply} />

      {/* Footer FAQ */}
      <section className="faq-strip container" id="faq">
        <p className="faq-strip__text">{data.faq.description}</p>
        <a href={data.faq.cta.href} className="pu-btn pu-btn--text">
          {data.faq.cta.label} →
        </a>
      </section>

      <footer className="footer">
        <p>© 2025 Presidency University, Bangalore. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;