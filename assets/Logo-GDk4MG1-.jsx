import React from 'react';

export default function Logo({ width = 100, height = 100, className = '' }) {
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 500 500" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background (Optional, kept transparent for web integration) */}
      
      {/* TN Main Lettermark */}
      {/* White parts of T and N */}
      <path 
        d="M 130 135 H 250 L 320 205 V 135 H 357 V 305 L 262 210 V 300 H 228 V 170 H 130 V 135 Z" 
        fill="white" 
      />

      {/* Green Accent 1: Under the left crossbar of T */}
      <path 
        d="M 145 170 H 172 L 172 198 Z" 
        fill="#3cae4b" 
      />

      {/* Green Accent 2: Bottom left of T's stem */}
      <path 
        d="M 176 268 V 295 H 210 Z" 
        fill="#3cae4b" 
      />

      {/* Green Accent 3: Top wedge of N */}
      <path 
        d="M 248 135 H 312 V 200 Z" 
        fill="#3cae4b" 
      />
    </svg>
  );
}
