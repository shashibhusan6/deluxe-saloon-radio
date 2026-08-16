import React from 'react';
import { Sparkles } from 'lucide-react';

export function BarbershopHero() {
  return (
    <section className="mb-10 max-w-5xl mx-auto px-4">
      <div className="glass-panel rounded-3xl overflow-hidden relative shadow-[0_16px_40px_rgba(0,0,0,0.06)] border border-white/90">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 items-center">
          
          {/* Illustration Container */}
          <div className="md:col-span-6 relative bg-white/40 p-4 md:p-6 border-b md:border-b-0 md:border-r border-slate-200/60 flex items-center justify-center">
            <div className="relative group w-full max-w-md aspect-4/3 rounded-2xl overflow-hidden border border-white/90 shadow-lg bg-slate-100">
              <img
                src="/barbershop_hero.png"
                alt="1990s Street Corner Indian Barbershop Deluxe Saloon"
                className="w-full h-full object-cover filter contrast-[1.05] brightness-[1.02] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-70 pointer-events-none"></div>
            </div>
          </div>

          {/* Saloon Atmosphere Info Box */}
          <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between h-full bg-white/60">
            <div>
              <div className="inline-flex items-center space-x-2 bg-rose-50 text-rose-700 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-rose-200/70 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                <span>24-Hour Retro Radio Atmosphere</span>
              </div>
              
              <h2 className="font-retro-serif text-2xl md:text-3xl font-extrabold text-slate-900 mb-3 leading-tight">
                Fresh Cuts, Hot Towels & 24/7 Live Radio Broadcast
              </h2>
              
              <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-6 font-medium">
                Step inside the Deluxe Saloon. The ceiling fan hums, the scent of lavender talcum powder fills the warm air, and our transistor radio broadcasts 24/7 across 4 daily shifts — Saloon Morning, Afternoon Dhaba, Evening Highway, and Late Night Bus.
              </p>
            </div>

            {/* Quick Barbershop Stats Grid */}
            <div className="grid grid-cols-3 gap-3 border-t border-slate-200/80 pt-4 text-center font-mono text-xs">
              <div className="bg-white/80 backdrop-blur-md p-2.5 rounded-2xl border border-slate-200/80 shadow-sm">
                <div className="font-extrabold text-slate-900 text-sm md:text-base">24 HOURS</div>
                <div className="text-slate-500 uppercase text-[10px] font-bold">Non-Stop Live</div>
              </div>
              <div className="bg-white/80 backdrop-blur-md p-2.5 rounded-2xl border border-slate-200/80 shadow-sm">
                <div className="font-extrabold text-rose-600 text-sm md:text-base">4 SHIFTS</div>
                <div className="text-slate-500 uppercase text-[10px] font-bold">Auto-Rotation</div>
              </div>
              <div className="bg-white/80 backdrop-blur-md p-2.5 rounded-2xl border border-slate-200/80 shadow-sm">
                <div className="font-extrabold text-amber-600 text-sm md:text-base">236+ SONGS</div>
                <div className="text-slate-500 uppercase text-[10px] font-bold">Retro Hits</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
