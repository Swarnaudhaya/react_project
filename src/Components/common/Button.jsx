import React from "react";

const Button = ({ label, href, variant = "primary" }) => {
  return (
    <a href={href} className={`pu-btn pu-btn--${variant}`}>
      {label}
    </a>
  );
};

export default Button;