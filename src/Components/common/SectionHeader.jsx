import React from "react";

const SectionHeader = ({ heading, subheading }) => {
  return (
    <div className="section-header">
      <h2 className="section-header__title">{heading}</h2>
      {subheading && <p className="section-header__sub">{subheading}</p>}
    </div>
  );
};

export default SectionHeader;