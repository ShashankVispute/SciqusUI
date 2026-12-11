import React from 'react';

interface SciqusLogoProps {
  variant?: 'header' | 'ams-light' | 'ams-dark';
  className?: string;
}

export const SciqusLogo: React.FC<SciqusLogoProps> = ({
  variant = 'header',
  className = '',
}) => {
  if (variant === 'header') {
    return (
      <div className={`inline-flex flex-col leading-none select-none ${className}`}>
        <span className="font-display text-[24px] font-extrabold tracking-[-0.03em] text-[#52277B]">
          SCIQUS
        </span>
        <span className="text-[7.5px] font-semibold tracking-[0.16em] text-[#52277B]/80 uppercase mt-0.5">
          INNOVATION AT CORE
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-baseline gap-2 select-none ${className}`}>
      <span
        className={`font-display text-2xl sm:text-[28px] font-extrabold tracking-[-0.03em] ${
          variant === 'ams-dark' ? 'text-[#52277B]' : 'text-[#5C2D8C]'
        }`}
      >
        SCIQUS
      </span>
      <span className="font-display text-2xl sm:text-[28px] font-medium tracking-[-0.02em] text-[#D84C98]">
        ams
      </span>
    </div>
  );
};
