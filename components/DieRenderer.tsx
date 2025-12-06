
import React from 'react';

interface DieRendererProps {
  className?: string;
  value: number | null;
  type: 'hope' | 'fear';
}

export const DieRenderer: React.FC<DieRendererProps> = ({ className, value, type }) => {
  // Colors based on type
  const fillColor = type === 'hope' ? 'fill-cyan-900/40' : 'fill-fuchsia-900/40';
  const strokeColor = type === 'hope' ? 'stroke-cyan-400' : 'stroke-fuchsia-400';
  const textColor = type === 'hope' ? 'fill-cyan-50' : 'fill-fuchsia-50';
  
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        className={`w-full h-full drop-shadow-lg transition-all duration-300`}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Pentagonal shape approximation for D12 2D representation */}
        <path
          d="M50 5 L95 38 L78 90 L22 90 L5 38 Z"
          className={`${fillColor} ${strokeColor} stroke-2 transition-colors duration-300`}
          strokeLinejoin="round"
        />
        {/* Inner detail lines to simulate 3D faces */}
        <path
          d="M50 5 L50 45 M95 38 L50 45 M5 38 L50 45 M22 90 L50 45 M78 90 L50 45"
          className={`${strokeColor} stroke-1 opacity-50`}
          fill="none"
        />
      </svg>
      
      {/* The Number */}
      <span className={`absolute text-4xl font-bold font-serif ${textColor} select-none`}>
        {value}
      </span>
    </div>
  );
};
