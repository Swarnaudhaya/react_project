import React from "react";
import Button from "./common/Button";

const ApplySection = ({ data }) => {
  const { heading, description, subtext, ctas } = data;

  return (
    <section className="apply" id="apply">
      <div className="container apply__inner">
        <h2 className="apply__heading">{heading}</h2>
        <p className="apply__desc">{description}</p>
        <p className="apply__sub">{subtext}</p>
        <div className="apply__ctas">
          {ctas.map((cta, i) => (
            <Button
              key={i}
              label={cta.label}
              href={cta.href}
              variant={i === 0 ? "primary" : "outline-dark"}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApplySection;