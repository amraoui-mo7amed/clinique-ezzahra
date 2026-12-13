import React from 'react';

export default function BrandLogo({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
        <path
          d="M19 3L33 9V19C33 27 27 32.5 19 35C11 32.5 5 27 5 19V9L19 3Z"
          stroke="#14B8A6"
          strokeWidth="1.6"
        />
        <path
          d="M19 12V26M12 19H26"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-none">
        <span className="font-display text-2xl text-white block">Clinique Ezzahra</span>
        <span className="text-[11px] text-[#14B8A6]">مصحة الزهراء · Zouaghi</span>
      </div>
    </div>
  );
}
