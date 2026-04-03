import React from 'react';

export const Logo = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#2DD4BF" />
      </linearGradient>
      <linearGradient id="handleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    {/* Handle */}
    <line x1="62" y1="62" x2="82" y2="82" stroke="url(#handleGrad)" strokeWidth="12" strokeLinecap="round" />
    {/* Ring */}
    <circle cx="42" cy="42" r="28" stroke="url(#ringGrad)" strokeWidth="8" />
    {/* Nodes */}
    <circle cx="32" cy="38" r="4" stroke="#38BDF8" strokeWidth="2.5" fill="#0D1117" />
    <circle cx="45" cy="48" r="4" stroke="#38BDF8" strokeWidth="2.5" fill="#0D1117" />
    <circle cx="55" cy="38" r="4" stroke="#38BDF8" strokeWidth="2.5" fill="#0D1117" />
    {/* Lines */}
    <line x1="35" y1="40" x2="42" y2="46" stroke="#38BDF8" strokeWidth="2.5" />
    <line x1="48" y1="46" x2="52" y2="40" stroke="#38BDF8" strokeWidth="2.5" />
    {/* Checkmark */}
    <path d="M48 32 L58 42 L75 18" stroke="#7DD3FC" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
  </svg>
);
