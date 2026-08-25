import React from 'react';
import windcomLogo from '../../assets/logo/windcom.png';

interface WindcomLogoProps {
  className?: string;
  variant?: 'dark' | 'light' | 'mono';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean; // kept for compatibility, not used
}

export const WindcomLogo: React.FC<WindcomLogoProps> = ({
  className = '',
  variant = 'dark',
  size = 'md',
}) => {
  const isLight = variant === 'light';
  const isMono = variant === 'mono';

  // Tuned for 2339×696 aspect ratio
  const sizes = {
    sm: 'h-8 max-w-[160px]',   // compact navbar
    md: 'h-10 max-w-[200px]',  // default
    lg: 'h-12 max-w-[240px]'   // larger / footer
  };

  return (
    <div
      className={`inline-flex items-center select-none ${className}`}
      id="windcom-brand-logo"
    >
      <img
        src={windcomLogo}
        alt="Windcom Distributions Pvt. Ltd."
        className={`
          ${sizes[size]}
          w-auto
          object-contain
          ${isMono ? 'grayscale' : ''}
          ${isLight ? 'brightness-0 invert' : ''}
        `}
      />
    </div>
  );
};