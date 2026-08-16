import React from 'react';
import { ROTATIONS, SONGS, getActiveScheduleId } from '../data/songsData';
import { Radio, Disc, Music } from 'lucide-react';

export function RadioTuner({ activeRotationId, onSelectRotation, isPlaying }) {
  const currentISTScheduleId = getActiveScheduleId();

  return (
    <div className="glass-panel p-5 sm:p-7 rounded-3xl mb-10 max-w-5xl mx-auto relative shadow-[0_16px_40px_rgba(0,0,0,0.06)] border border-white/90">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-200/80">
        
        {/* Tuner Badge */}
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-rose-50 rounded-2xl border border-rose-200/80 shadow-sm">
            <Radio className="w-5 h-5 text-rose-600 animate-pulse" />
          </div>
          <div>
            <span className="font-hindi text-xl text-rose-600 font-extrabold block leading-none">रेडियो ट्यूनर (AM/FM)</span>
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-widest block mt-0.5 font-bold">
              DELUXE MW/FM RECEIVER Model 1994
            </span>
          </div>
        </div>

        {/* Status Indicator Pill */}
        <div className="flex items-center space-x-2 text-xs font-mono bg-white/80 px-4 py-1.5 rounded-full border border-slate-200/80 shadow-sm backdrop-blur-md">
          <span className={`w-2.5 h-2.5 rounded-full ${isPlaying ? 'bg-emerald-500 animate-ping' : 'bg-amber-500'}`}></span>
          <span className="text-slate-800 font-extrabold tracking-wider">
            {isPlaying ? 'TUNED & BROADCASTING' : 'READY TO PLAY'}
          </span>
        </div>
      </div>

      {/* Glass Backlit Frequency Gauge Scale */}
      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 relative overflow-hidden mb-6 shadow-xl">
        {/* Dial Numbers */}
        <div className="flex justify-between items-end h-10 text-[11px] font-mono text-slate-300 pb-1 border-b border-slate-700 select-none font-extrabold tracking-wider">
          <span>00:00 (NIGHT BUS)</span>
          <span>06:00 (SALOON)</span>
          <span>12:00 (DHABA)</span>
          <span>18:00 (TRUCKER)</span>
          <span>24:00</span>
        </div>

        {/* Small Tick Marks */}
        <div className="flex justify-between items-center h-3 my-1">
          {Array.from({ length: 41 }).map((_, i) => (
            <div
              key={i}
              className={`w-0.5 ${i % 10 === 0 ? 'h-3 bg-rose-500 w-1' : i % 5 === 0 ? 'h-2 bg-amber-400' : 'h-1.5 bg-slate-700'}`}
            ></div>
          ))}
        </div>

        {/* Dynamic 24-Hour Red Tuning Needle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-rose-500 shadow-[0_0_16px_rgba(244,63,94,0.9)] transition-all duration-500 ease-out z-10"
          style={{ left: `${Math.min(98, Math.max(2, (new Date().getHours() / 24) * 100))}%` }}
        >
          <div className="w-3.5 h-3.5 bg-white rounded-full -ml-1.25 mt-1 border-2 border-rose-600 shadow-md"></div>
        </div>
      </div>

      {/* Rotation Card Preset Grid */}
      <div className="grid grid-cols-1 gap-3">
        {ROTATIONS.map((rot) => {
          const isActive = rot.id === activeRotationId;
          const isLiveNow = rot.id === currentISTScheduleId;

          return (
            <button
              key={rot.id}
              onClick={() => onSelectRotation(rot.id)}
              className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border text-left transition-all duration-200 relative group overflow-hidden gap-3 ${
                isActive
                  ? 'bg-slate-900 border-slate-800 text-white shadow-xl scale-[1.01]'
                  : 'bg-white/80 border-slate-200/80 text-slate-800 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="flex items-center space-x-3.5">
                {isActive && isPlaying ? (
                  <div className="p-2.5 bg-slate-800 rounded-xl border border-slate-700">
                    <Disc className="w-5 h-5 text-rose-500 animate-spin-slow shrink-0" />
                  </div>
                ) : (
                  <div className="p-2.5 bg-slate-100 rounded-xl border border-slate-200/60">
                    <Music className="w-5 h-5 text-rose-600 shrink-0" />
                  </div>
                )}
                <div>
                  <div className="flex items-center space-x-2">
                    <span className={`font-hindi text-lg font-extrabold block ${isActive ? 'text-rose-400' : 'text-rose-600'}`}>{rot.hindiName}</span>
                    {isLiveNow && (
                      <span className="bg-rose-600 text-white font-mono text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse shadow-sm">
                        ● LIVE NOW
                      </span>
                    )}
                  </div>
                  <span className={`font-bold text-sm uppercase tracking-wide ${isActive ? 'text-white' : 'text-slate-900'}`}>{rot.name}</span>
                </div>
              </div>

              <div className="text-right">
                <span className={`text-xs font-mono px-3 py-1 rounded-full border font-extrabold block shadow-sm ${isActive ? 'bg-slate-800 text-rose-400 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                  {rot.timeSlot}
                </span>
                <span className={`text-[10px] font-mono font-bold mt-1 block uppercase tracking-wider ${isActive ? 'text-slate-400' : 'text-slate-500'}`}>
                  PLAY ALL {SONGS.filter(s => s.rotationId === rot.id).length} TRACKS
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
