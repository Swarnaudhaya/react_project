import React from "react";
import data from "./data/homepageData.json";

import Hero from "./components/Hero";
import WhyChoose from "./components/WhyChoose";
import Programmes from "./components/Programmes";
import CampusLife from "./components/CampusLife";
import ApplySection from "./components/ApplySection";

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

      {/* ALL SECTIONS */}
      <Hero data={data.hero} />
      <WhyChoose data={data.whyChoose} />
      <Programmes data={data.programmes} />
      <CampusLife data={data.campus} />
      <ApplySection data={data.apply} />

      {/* FAQ */}
      <section className="faq-wrapper" id="faq">
        <div className="faq-strip">
          <p className="faq-strip__text">{data.faq.description}</p>
          <a href={data.faq.cta.href} className="pu-btn pu-btn--text faq-strip__link">
            {data.faq.cta.label} &rarr;
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 Presidency University, Bangalore. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;