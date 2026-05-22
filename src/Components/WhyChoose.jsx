import React from "react";
import SectionHeader from "./common/SectionHeader";

const WhyChoose = ({ data }) => {
  const { heading, subheading, features } = data;

  return (
    <section className="why-choose" id="why">
      <div className="container">
        <SectionHeader heading={heading} subheading={subheading} />
        <div className="why-choose__grid">
          {features.map((feature) => (
            <div key={feature.id} className="pu-card why-choose__card">
              <div className="pu-card__icon">{feature.icon}</div>
              <p className="why-choose__text">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;