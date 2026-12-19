import React from 'react';
import type { CardProps } from '../../types/index.js';

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = false,
}) => {
  const baseClasses = 'glass-panel p-6 border border-white/60';
  const hoverClasses = hoverable ? 'hover:shadow-glass-hover hover:-translate-y-1 hover:border-brand-300/60 cursor-pointer' : '';
  
  const classes = `
    ${baseClasses}
    ${hoverClasses}
    ${className}
  `.trim();

  return (
    <div className={classes}>
      {children}
    </div>
  );
};

export default Card;
