import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  customLogoUrl?: string;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
  customLogoUrl,
  className = '',
}) => {
  if (customLogoUrl) {
    return (
      <span className={`inline-flex items-center whitespace-nowrap shrink-0 ${className}`}>
        <img
          src={customLogoUrl}
          alt="Malabar Gold & Diamonds"
          referrerPolicy="no-referrer"
          className={`${compact ? 'h-8' : 'h-10'} w-auto max-w-[180px] object-contain`}
        />
      </span>
    );
  }

  const isLight = variant === 'light';
  const primaryText = isLight ? 'text-[#FAF7F2]' : 'text-[#3B0A14]';
  const subText = isLight ? 'text-[#FAECC6]' : 'text-[#B8913D]';
  const strokeMain = isLight ? '#FAECC6' : '#CCA44F';
  const strokeAccent = isLight ? '#EED28C' : '#4A0E1B';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        width={compact ? '28' : '32'}
        height={compact ? '28' : '32'}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M20 2.5L37.5 20L20 37.5L2.5 20L20 2.5Z"
          stroke={strokeMain}
          strokeWidth="1.25"
        />
        <path
          d="M20 6.5L33.5 20L20 33.5L6.5 20L20 6.5Z"
          stroke={strokeAccent}
          strokeWidth="0.9"
          strokeOpacity="0.85"
        />
        <path
          d="M12.5 26V15.5L20 22.5L27.5 15.5V26"
          stroke={strokeMain}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="12.5" r="1.6" fill={strokeMain} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-[0.16em] uppercase ${
            compact ? 'text-[17px]' : 'text-[20px]'
          } ${primaryText}`}
        >
          Malabar
        </span>
        <span
          className={`text-[10px] font-medium tracking-[0.2em] uppercase mt-0.5 ${subText}`}
        >
          Gold &amp; Diamonds
        </span>
      </span>
    </span>
  );
};
