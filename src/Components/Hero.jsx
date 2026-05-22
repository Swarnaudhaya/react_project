import React from "react";
import Button from "./common/Button";

const Hero = ({ data }) => {
  const { h1, tagline, description, ctas } = data;

  return (
    <section className="hero">
      <div className="hero__overlay" />
      <div className="hero__content container">
        <div className="hero__badge">🌏 International Students Welcome</div>
        <h1 className="hero__h1">{h1}</h1>
        <p className="hero__tagline">{tagline}</p>
        <p className="hero__desc">{description}</p>
        <div className="hero__ctas">
          {ctas.map((cta, i) => (
            <Button
              key={i}
              label={cta.label}
              href={cta.href}
              variant={i === 0 ? "primary" : "outline"}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;