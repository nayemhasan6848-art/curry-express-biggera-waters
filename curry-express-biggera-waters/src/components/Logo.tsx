/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  className?: string;
  showChef?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-16 w-auto", showChef = true }) => {
  return (
    <div className={`flex items-center select-none ${className}`} id="brand-logo">
      <svg 
        viewBox="0 0 200 200" 
        className="h-full w-full object-contain"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background white circle */}
        <circle cx="100" cy="100" r="95" fill="#FFFFFF" stroke="#ECECEC" strokeWidth="2" />
        
        {/* Deep Curry Red Oval Medallion */}
        <ellipse cx="118" cy="102" rx="68" ry="42" fill="#8E1E2D" stroke="#D4A017" strokeWidth="2.5" />
        
        {/* White Mosque/Taj Mahal Dome Silhouette inside Oval */}
        <path 
          d="M 118,72 
             C 114,72 113,67 113,64 
             C 113,67 112,72 108,72 
             C 102,72 96,75 96,82 
             L 140,82 
             C 140,75 134,72 118,72 Z" 
          fill="#FFFFFF" 
          opacity="0.15" 
        />
        
        {/* Outer Golden Border Glow/Outline for Red Oval */}
        <ellipse cx="118" cy="102" rx="72" ry="46" fill="none" stroke="#D4A017" strokeWidth="1" strokeDasharray="3 3" opacity="0.7"/>

        {/* Friendly Chef Cartoon on Left Side */}
        {showChef && (
          <g transform="translate(14, 55) scale(0.65)" id="chef-cartoon">
            {/* Chef Hat */}
            <path d="M 32,25 C 28,15 15,10 25,2 C 35,-6 45,5 50,0 C 58,-5 70,5 68,15 C 66,22 60,25 55,25 Z" fill="#FFFFFF" stroke="#222222" strokeWidth="3" strokeLinejoin="round" />
            <rect x="32" y="22" width="23" height="11" rx="2" fill="#FFFFFF" stroke="#222222" strokeWidth="3" />
            {/* Chef Hat Red Ribbon Accent */}
            <path d="M 32,30 L 55,30" stroke="#8E1E2D" strokeWidth="3" />

            {/* Chef Face */}
            <path d="M 28,33 C 25,33 22,35 22,38 C 22,42 26,45 28,45 C 26,48 24,52 24,56 C 24,63 32,68 45,68 C 58,68 64,61 64,54 C 64,48 60,45 57,43 C 57,36 45,33 28,33 Z" fill="#FFDBAC" stroke="#222222" strokeWidth="3" strokeLinejoin="round" />
            
            {/* Eyes */}
            <ellipse cx="34" cy="44" rx="2.5" ry="3.5" fill="#222222" />
            <ellipse cx="46" cy="44" rx="2.5" ry="3.5" fill="#222222" />
            
            {/* Cheerful Wink Brow */}
            <path d="M 31,39 C 33,38 36,39 37,40" stroke="#222222" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 43,39 C 45,38 48,39 49,40" stroke="#222222" strokeWidth="2.5" fill="none" strokeLinecap="round" />

            {/* Nose pointing to logo / smelling delicious curry */}
            <path d="M 28,43 C 20,43 18,48 20,51 C 22,53 26,51 28,48" fill="#FFDBAC" stroke="#222222" strokeWidth="3" strokeLinejoin="round" />

            {/* Rosy Cheeks */}
            <circle cx="31" cy="49" r="4" fill="#FF8A8A" opacity="0.6" />
            <circle cx="50" cy="49" r="4" fill="#FF8A8A" opacity="0.6" />

            {/* Happy Smile & Lips */}
            <path d="M 32,54 C 36,59 44,59 48,54" stroke="#222222" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            
            {/* Chef Mustache */}
            <path d="M 26,50 C 32,50 34,48 38,51 C 42,48 44,50 50,50 C 53,50 55,47 55,47 C 55,47 48,54 38,54 C 28,54 26,50 26,50 Z" fill="#4B3621" stroke="#222222" strokeWidth="1" />

            {/* Chef Body / Jacket */}
            <path d="M 22,67 C 15,67 5,74 5,88 C 5,102 12,118 28,118 C 45,118 64,118 68,105 C 72,92 68,75 52,69 C 48,68 32,67 22,67 Z" fill="#FFFFFF" stroke="#222222" strokeWidth="3" strokeLinejoin="round" />
            
            {/* Thumbs Up Hand (Right hand of chef, left side of viewer) */}
            <path d="M 68,75 C 72,75 76,73 78,76 C 80,78 78,82 76,84 C 79,84 81,86 81,89 C 81,91 78,93 75,94 C 77,95 78,97 78,99 C 78,101 75,103 72,103 C 71,103 68,101 66,101" fill="#FFDBAC" stroke="#222222" strokeWidth="3" strokeLinecap="round" />
            {/* Thumb sticking up */}
            <path d="M 67,82 C 67,73 70,68 73,68 C 76,68 76,76 72,82" fill="#FFDBAC" stroke="#222222" strokeWidth="3" strokeLinecap="round" />

            {/* Hand Pointing to Logo (Chef's left hand, viewer's right) */}
            <path d="M 12,85 C 8,82 2,82 2,88 C 2,92 5,95 8,95 L 18,92" fill="#FFDBAC" stroke="#222222" strokeWidth="3" strokeLinecap="round" />
            {/* Red Spoon or Tie Accent */}
            <path d="M 33,68 L 36,88 L 33,92 L 30,88 Z" fill="#8E1E2D" stroke="#222222" strokeWidth="2" />
            {/* Buttons on Chef Coat */}
            <circle cx="43" cy="78" r="2.5" fill="#222222" />
            <circle cx="43" cy="90" r="2.5" fill="#222222" />
          </g>
        )}

        {/* Text "Curry Express" */}
        {/* "Curry" */}
        <text 
          x="118" 
          y="95" 
          fontFamily="'Comfortaa', 'Fredoka One', 'Quicksand', 'Arial Rounded MT Bold', sans-serif" 
          fontSize="23" 
          fontWeight="bold" 
          fill="#D4A017" 
          textAnchor="middle"
        >
          Curry
        </text>
        
        {/* "Express" */}
        <text 
          x="118" 
          y="120" 
          fontFamily="'Comfortaa', 'Fredoka One', 'Quicksand', 'Arial Rounded MT Bold', sans-serif" 
          fontSize="21" 
          fontWeight="bold" 
          fill="#FFFFFF" 
          textAnchor="middle"
        >
          Express
        </text>

        {/* Subtle Decorative Golden Swirl underneath */}
        <path d="M 85,130 Q 118,140 151,130" fill="none" stroke="#D4A017" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      </svg>
      <span className="sr-only">Curry Express Biggera Waters</span>
    </div>
  );
};
