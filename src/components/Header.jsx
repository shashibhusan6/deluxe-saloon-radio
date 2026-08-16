import React, { useState, useEffect } from 'react';
import { Radio, Scissors, Music } from 'lucide-react';

export function Header({ activePage, setActivePage }) {
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).toLowerCase();
      setTimeString(`${formatted} — online`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="glass-panel sticky top-0 z-40 relative overflow-hidden border-b border-white/80 shadow-[0_8px_32px_0_rgba(31,38,135,0.06)]">
      {/* Top Barber Pole Animated Stripe */}
      <div className="h-1.5 w-full barber-pole-stripe"></div>

      <div className="max-w-6xl mx-auto px-4 py-5 md:py-6">
        {/* Top Status Bar: Clock + Frequency */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs md:text-sm font-medium tracking-wide border-b border-slate-200/60 pb-3.5 mb-5 text-slate-600">
          
          {/* Live Status + Clock */}
          <div className="flex items-center space-x-2 bg-white/80 px-3.5 py-1.5 rounded-full border border-slate-200/80 shadow-sm backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-600"></span>
            </span>
            <span className="font-mono text-slate-800 font-bold tracking-wider">{timeString || '5:47 pm — live broadcast'}</span>
          </div>

          {/* Barber Shop Details */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <span className="hidden sm:inline-flex items-center space-x-1.5 bg-rose-50 text-rose-700 px-3 py-1 rounded-full font-bold border border-rose-200/70 shadow-sm">
              <Scissors className="w-3.5 h-3.5 text-rose-600" />
              <span>EST. 1994 • SALOON & RADIO</span>
            </span>
            <span className="font-mono bg-slate-900 text-white px-3 py-1 rounded-full border border-slate-700 font-extrabold tracking-wider shadow-sm">
              AM 840 kHz • MEDIUM WAVE
            </span>
          </div>
        </div>

        {/* Brand Header */}
        <div className="text-center my-3 relative">
          {/* Stylized Hindi Calligraphy Title */}
          <div className="font-hindi text-3xl sm:text-4xl md:text-5xl text-rose-600 tracking-wider mb-1 drop-shadow-sm select-none">
            डीलक्स सैलून रेडियो स्टेशन
          </div>

          {/* English Main Title */}
          <h1 className="font-retro-serif text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 uppercase my-1.5 drop-shadow-sm">
            DELUXE SALOON RADIO STATION
          </h1>

          {/* Subtitle */}
          <div className="flex items-center justify-center space-x-3 text-xs sm:text-sm font-extrabold tracking-widest text-slate-500 uppercase">
            <span className="h-0.5 w-8 sm:w-16 bg-gradient-to-r from-transparent to-rose-500"></span>
            <span>24-HOUR RETRO BROADCAST • 4 DAILY SHIFTS</span>
            <span className="h-0.5 w-8 sm:w-16 bg-gradient-to-l from-transparent to-rose-500"></span>
          </div>
        </div>

        {/* Liquid Glass Segment Page Navigation Tabs */}
        <nav className="mt-6 flex justify-center">
          <div className="inline-flex p-1.5 bg-white/80 border border-slate-200/80 rounded-full shadow-lg backdrop-blur-xl">
            <button
              onClick={() => setActivePage('radio')}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 ${
                activePage === 'radio'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              <Radio className="w-4 h-4 text-rose-500" />
              <span>📻 1. LIVE RADIO (HOME)</span>
            </button>

            <button
              onClick={() => setActivePage('playlist')}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 ${
                activePage === 'playlist'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
              }`}
            >
              <Music className="w-4 h-4 text-amber-500" />
              <span>📼 2. PLAYLIST & CASSETTES</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
