
import React, { useState, useEffect } from 'react';
import { Quote } from '../types';

interface QuoteCardProps {
  quote: Quote | null;
  loading: boolean;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({ quote, loading }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 10, y: y * -10 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  if (loading) {
    return (
      <div className="w-full max-w-xl mx-auto h-[400px] flex items-center justify-center">
        <div className="relative">
          <div className="w-24 h-24 border-4 border-dashed border-gray-300 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] uppercase text-gray-400">Loading</div>
        </div>
      </div>
    );
  }

  if (!quote) return null;

  return (
    <div 
      className="w-full max-w-2xl mx-auto py-12 desk-perspective"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        style={{ 
          transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
          transition: 'transform 0.1s ease-out'
        }}
        className="parchment-texture paper-edge shadow-2xl p-10 md:p-16 animate-unfold relative min-h-[450px] flex flex-col justify-between"
      >
        {/* Decorative corner element */}
        <div className="absolute top-4 left-4 border-t border-l border-gray-300 w-8 h-8 opacity-40"></div>
        <div className="absolute bottom-4 right-4 border-b border-r border-gray-300 w-8 h-8 opacity-40"></div>

        <div className="relative z-10 flex-grow flex flex-col justify-center">
          <div className="mb-8 opacity-20">
             <i className="fa-solid fa-feather-pointed text-4xl transform -rotate-45"></i>
          </div>
          
          <blockquote className="font-serif text-3xl md:text-5xl text-[#2c2c2c] leading-[1.1] mb-12 italic relative">
            <span className="absolute -left-8 -top-4 text-6xl opacity-10 font-serif">"</span>
            {quote.text}
          </blockquote>
        </div>

        <div className="relative z-10 pt-10 border-t border-gray-200/50 flex flex-col md:flex-row items-baseline justify-between gap-4">
          <div>
            <cite className="not-italic block font-serif text-2xl text-[#1a1a1a]">
              {quote.author}
            </cite>
            <span className="font-mono text-xs text-gray-500 uppercase tracking-widest mt-1 block">
              Period: {quote.year}
            </span>
          </div>
          
          <div className="max-w-[200px] text-right">
             <span className="font-mono text-[9px] text-gray-400 uppercase block mb-1 tracking-tighter">Footnote:</span>
             <p className="font-mono text-[11px] text-gray-500 leading-tight leading-relaxed italic">
               {quote.context}
             </p>
          </div>
        </div>

        {/* Subtle "Watermark" */}
        <div className="absolute bottom-10 left-10 opacity-[0.03] select-none pointer-events-none">
          <h2 className="text-8xl font-serif font-bold -rotate-12">LUMINA</h2>
        </div>
      </div>
    </div>
  );
};
