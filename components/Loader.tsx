import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <svg
        className="h-24 w-24 animate-spin-slow pentagram-glow"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#F7E8A6', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#D4AF37', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#A87C00', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="11" stroke="url(#gold-gradient)" />
        <path
          d="M12,1 L18.8,20.5 L2,7.5 H22 L5.2,20.5 Z"
          stroke="url(#gold-gradient)"
        />
      </svg>
    </div>
  );
};

export default Loader;
