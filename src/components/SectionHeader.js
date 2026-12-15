import React from 'react';

function SectionHeader({ id, eyebrow, title, intro }) {
  return (
    <div className="section-header">
      <p className="section-subtitle">{eyebrow}</p>
      <h2 className="section-title" id={id}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

export default SectionHeader;
