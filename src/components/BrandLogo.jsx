import React from 'react';

export default function BrandLogo({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/logo.jpg"
        alt="Logo officiel Clinique Ezzahra"
        className="w-11 h-11 rounded-xl object-contain bg-white p-1 border border-[#3EAEC4]/35 shadow-sm"
      />
      <div className="leading-none">
        <span className="font-display text-2xl text-[#35296E] block">Clinique Ezzahra</span>
        <span className="text-[11px] text-[#3EAEC4] font-semibold">مصحة الزهراء · Zouaghi</span>
      </div>
    </div>
  );
}
