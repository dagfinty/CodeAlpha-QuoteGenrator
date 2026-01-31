
import React, { useState, useEffect, useCallback } from 'react';
import { Quote, Niche } from './types';
import { fetchRandomQuote } from './services/quotableService';
import { QuoteCard } from './components/QuoteCard';
import { FeelingSelector } from './components/FeelingSelector';

const App: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [niche, setNiche] = useState<Niche>('Inspirational');

  const getNewQuote = useCallback(async (selectedNiche: Niche) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRandomQuote(selectedNiche);
      setQuote(data);
    } catch (err: any) {
      setError(err.message || 'Failed to retrieve wisdom from the vault.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getNewQuote(niche);
  }, []);

  const handleNicheChange = (newNiche: Niche) => {
    setNiche(newNiche);
    getNewQuote(newNiche);
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center py-16 px-4">
      {/* Decorative "Desk" Background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="absolute -top-20 -right-20 w-96 h-96 border border-gray-400 rounded-full rotate-45"></div>
        <div className="absolute top-1/4 -left-10 w-48 h-1 bg-gray-400 opacity-20"></div>
        <div className="absolute bottom-10 right-1/4 w-32 h-32 border-2 border-gray-400 rounded-lg -rotate-12"></div>
      </div>

      <header className="relative z-20 text-center mb-16">
        <h1 className="text-6xl md:text-8xl font-serif text-gray-900 mb-2 tracking-tighter flex items-center justify-center">
          Lumina
          <span className="ml-2 w-3 h-3 bg-amber-800 rounded-full inline-block animate-pulse"></span>
        </h1>
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-gray-500">
          The Curated Wisdom Archive // v2.0
        </p>
      </header>

      <main className="w-full max-w-5xl flex flex-col items-center">
        <FeelingSelector
          selectedNiche={niche}
          onSelect={handleNicheChange}
          disabled={loading}
        />

        <div className="w-full relative">
          {error && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 paper-edge bg-red-100 text-red-800 px-6 py-3 font-mono text-xs uppercase tracking-widest border border-red-200 shadow-lg">
              System Error: {error}
            </div>
          )}

          <QuoteCard quote={quote} loading={loading} />
        </div>

        {/* The Wax Seal Button */}
        <div className="mt-16 flex flex-col items-center">
          <button
            onClick={() => getNewQuote(niche)}
            disabled={loading}
            className="group relative w-20 h-20 rounded-full bg-amber-900 border-4 border-amber-950 shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-90 disabled:opacity-50 paper-edge"
          >
            {loading ? (
              <i className="fa-solid fa-compass fa-spin text-amber-200 text-2xl"></i>
            ) : (
              <i className="fa-solid fa-stamp text-amber-200 text-2xl group-hover:rotate-12 transition-transform"></i>
            )}

            {/* Label for the seal */}
            <div className="absolute -bottom-10 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
              Request New Leaf
            </div>
          </button>
        </div>
      </main>

      <footer className="mt-24 relative z-20 text-center">
        <div className="w-12 h-[1px] bg-gray-300 mx-auto mb-4"></div>
        <p className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
          Transcribed via Gemini-3 • © {new Date().getFullYear()} Scholar's Archive
        </p>
      </footer>
    </div>
  );
};

export default App;
