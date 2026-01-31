
import React from 'react';
import { Niche, NICHES } from '../types';

interface FeelingSelectorProps {
  selectedNiche: Niche;
  onSelect: (niche: Niche) => void;
  disabled: boolean;
}

export const FeelingSelector: React.FC<FeelingSelectorProps> = ({ selectedNiche, onSelect, disabled }) => {
  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 flex flex-col items-start space-y-2 pl-2">
      <div className="mb-4 -rotate-90 origin-left translate-x-4 text-[10px] font-bold tracking-[0.3em] text-gray-400 uppercase">
        Mood Archive
      </div>
      {NICHES.map((niche, idx) => (
        <button
          key={niche}
          onClick={() => onSelect(niche)}
          disabled={disabled}
          style={{ transform: `translateX(${selectedNiche === niche ? '10px' : '0'}) rotate(${idx % 2 === 0 ? '-1deg' : '1deg'})` }}
          className={`
            group relative flex items-center px-4 py-3 transition-all duration-300 paper-edge
            ${selectedNiche === niche 
              ? 'bg-[#e8e4d9] text-brown-900 shadow-md border-l-4 border-amber-800' 
              : 'bg-[#f4f1ea] text-gray-500 hover:translate-x-2 border-l-2 border-gray-200'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          <span className={`text-xs font-mono font-bold tracking-tighter ${selectedNiche === niche ? 'opacity-100' : 'opacity-60'}`}>
            0{idx + 1} // {niche.toUpperCase()}
          </span>
          {selectedNiche === niche && (
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-amber-800 rounded-full mr-2"></div>
          )}
        </button>
      ))}
    </div>
  );
};
