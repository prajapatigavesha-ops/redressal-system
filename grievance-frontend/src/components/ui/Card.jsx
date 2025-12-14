import React from 'react';

const Card = ({ children, className = '', ...props }) => {
  return (
    <div className={`glass-panel ${className}`} style={{ padding: 'var(--space-lg)' }} {...props}>
      {children}
    </div>
  );
};

export default Card;
