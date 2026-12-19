import React from 'react';
import type { ButtonProps } from '../../types/index.js';

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none select-none';
  
  const variants = {
    primary: 'bg-gradient-to-r from-brand-600 via-brand-500 to-cyan-500 text-white hover:from-brand-700 hover:to-cyan-600 shadow-md shadow-brand-500/20 hover:shadow-glow-sm hover:-translate-y-0.5 active:translate-y-0 focus:ring-brand-500',
    secondary: 'bg-white/90 text-brand-700 border border-brand-200/80 hover:bg-brand-50/80 hover:border-brand-300 shadow-xs focus:ring-brand-400',
    outline: 'border border-brand-500/80 text-brand-600 hover:bg-brand-50 hover:text-brand-700 focus:ring-brand-400',
    ghost: 'text-slate-600 hover:text-brand-600 hover:bg-brand-50/60 focus:ring-brand-300',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
    md: 'px-4 py-2 text-sm rounded-xl gap-2',
    lg: 'px-6 py-3 text-base rounded-xl gap-2.5',
  };

  const classes = `
    ${baseClasses}
    ${variants[variant]}
    ${sizes[size]}
    ${className}
  `.trim();

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;
