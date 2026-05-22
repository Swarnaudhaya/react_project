import React from "react";
import SectionHeader from "./common/SectionHeader";
import Button from "./common/Button";

const Programmes = ({ data }) => {
  const { heading, subheading, items } = data;

  return (
    <section className="programmes" id="programmes">
      <div className="container">
        <SectionHeader heading={heading} subheading={subheading} />
        <div className="programmes__grid">
          {items.map((item) => (
            <div key={item.id} className="programmes__card">
              <div>
                <h3 className="pu-card__title">{item.level}</h3>
                <p className="pu-card__desc">{item.description}</p>
              </div>
              <Button label={item.cta.label} href={item.cta.href} variant="text" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programmes;