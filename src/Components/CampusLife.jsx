import React from "react";
import SectionHeader from "./common/SectionHeader";
import Button from "./common/Button";

const CampusLife = ({ data }) => {
  const { heading, description, highlights, clubsNote, cta } = data;

  return (
    <section className="campus" id="campus">
      <div className="container">
        <SectionHeader heading={heading} />
        <div className="campus__inner">
          <div className="campus__text">
            <p className="campus__desc">{description}</p>
            <p className="campus__clubs">{clubsNote}</p>
            <Button label={cta.label} href={cta.href} variant="primary" />
          </div>

          <div className="campus__highlights">
            {highlights.map((h) => (
              <div key={h.id} className="campus__highlight-item">
                <span className="campus__highlight-icon">{h.icon}</span>
                <span className="campus__highlight-label">{h.label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CampusLife;