import React from "react";

const Card = ({ icon, title, description, children, className = "" }) => {
  return (
    <div className={`pu-card ${className}`}>
      {icon && <span className="pu-card__icon">{icon}</span>}
      {title && <h3 className="pu-card__title">{title}</h3>}
      {description && <p className="pu-card__desc">{description}</p>}
      {children}
    </div>
  );
};

export default Card;