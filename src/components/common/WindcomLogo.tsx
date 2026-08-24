import React from 'react';

interface WindcomLogoProps {
  className?: string;
  variant?: 'dark' | 'light' | 'mono';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const WindcomLogo: React.FC<WindcomLogoProps> = ({
  className = '',
  variant = 'dark',
  size = 'md',
  showTagline = true
}) => {
  const isLight = variant === 'light';

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12'
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl'
  };

  const subtitleSizes = {
    sm: 'text-[9px]',
    md: 'text-[10px]',
    lg: 'text-xs'
  };

  const taglineSizes = {
    sm: 'text-[8px]',
    md: 'text-[9.5px]',
    lg: 'text-[11px]'
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`} id="windcom-brand-logo">
      {/* Brand Icon: Dynamic Geometric 'W' with Forward Red Distribution Vector */}
      <div className={`relative flex items-center justify-center shrink-0 ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-xs"
        >
          {/* Base Rounded Geometric Hexagon / Shield */}
          <rect
            x="2"
            y="2"
            width="40"
            height="40"
            rx="8"
            fill={isLight ? '#FFFFFF' : '#111827'}
            stroke={isLight ? '#FFFFFF' : '#1F2937'}
            strokeWidth="1.5"
          />

          {/* Left Wing / Pillar of W */}
          <path
            d="M9 13L15 31H18.5L14.5 13H9Z"
            fill={isLight ? '#111827' : '#FFFFFF'}
          />

          {/* Center Dynamic Red Vector Arrow / Chevron */}
          <path
            d="M17.5 31L22 17L26.5 31H22.5L22 25.5L21.5 31H17.5Z"
            fill="#DC2626"
          />
          <path
            d="M22 11L28 23H24L22 18L20 23H16L22 11Z"
            fill="#DC2626"
          />

          {/* Right Wing of W */}
          <path
            d="M29.5 13L25.5 31H29L35 13H29.5Z"
            fill={isLight ? '#111827' : '#FFFFFF'}
          />

          {/* Accent dot indicator */}
          <circle cx="34.5" cy="11.5" r="2" fill="#DC2626" />
        </svg>
      </div>

      {/* Typography Stack */}
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-baseline gap-1">
          <span
            className={`font-black tracking-tight uppercase font-sans ${titleSizes[size]} ${
              isLight ? 'text-white' : 'text-stone-900'
            }`}
          >
            WIND<span className="text-red-600">COM</span>
          </span>
        </div>

        <span
          className={`font-semibold tracking-[0.14em] uppercase mt-0.5 ${subtitleSizes[size]} ${
            isLight ? 'text-stone-300' : 'text-stone-600'
          }`}
        >
          DISTRIBUTIONS PVT. LTD.
        </span>

        {showTagline && (
          <div className="flex items-center gap-1 mt-1">
            <span className="w-1.5 h-0.5 bg-red-600 rounded-full shrink-0" />
            <span
              className={`font-medium italic tracking-wider uppercase font-sans ${taglineSizes[size]} ${
                isLight ? 'text-red-400' : 'text-red-700'
              }`}
            >
              “YOUR BUSINESS PARTNER...”
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
