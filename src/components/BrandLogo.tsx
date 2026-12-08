import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={compact ? 30 : 34}
        height={compact ? 30 : 34}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="10"
          fill="#EFEAE0"
          stroke="#2D332B"
          strokeOpacity="0.14"
        />
        <path
          d="M10.5 12.5C10.5 10.8431 11.8431 9.5 13.5 9.5H17.5C20.5376 9.5 23 11.9624 23 15C23 18.0376 20.5376 20.5 17.5 20.5H14L10.5 23.2V12.5Z"
          stroke="#2D332B"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 16.5C25.5 15.1193 24.3807 14 23 14H19.5C16.7386 14 14.5 16.2386 14.5 19C14.5 21.7614 16.7386 24 19.5 24H22.2L25.5 26.5V16.5Z"
          fill="#6F826E"
          fillOpacity="0.18"
          stroke="#6F826E"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>

      <span className="inline-flex items-baseline gap-1.5 leading-none">
        <span
          className={`font-display font-semibold tracking-tight text-[#2D332B] ${
            compact ? 'text-[1.35rem]' : 'text-[1.55rem]'
          }`}
        >
          D&amp;D
        </span>
        <span
          className={`font-sans font-medium tracking-[0.06em] text-[#5F665D] ${
            compact ? 'text-[0.72rem]' : 'text-[0.8rem]'
          }`}
        >
          Languages
        </span>
      </span>
    </span>
  );
};
