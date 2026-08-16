import React from 'react';
import { Wifi, Signal } from 'lucide-react';

export function NetworkDisclaimer() {
  return (
    <div className="max-w-5xl mx-auto px-4 my-6">
      <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-amber-300/60 bg-gradient-to-r from-amber-50/90 via-orange-50/70 to-rose-50/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
        {/* Background Subtle Wave Overlay */}
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-amber-200/30 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          {/* Left Icon & Text Header */}
          <div className="flex items-start space-x-3.5">
            <div className="p-3 bg-amber-500 text-white rounded-2xl shadow-md shrink-0 border border-amber-400">
              <Wifi className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-hindi text-lg font-extrabold text-amber-900 leading-tight">
                  बिना रुकावट संगीत के लिए तेज़ इंटरनेट आवश्यक
                </span>
                <span className="bg-amber-200/80 text-amber-900 text-[10px] font-mono font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-amber-300">
                  NETWORK NOTICE
                </span>
              </div>
              <h4 className="font-retro-serif text-base sm:text-lg font-black text-slate-900 uppercase tracking-tight mt-0.5">
                STABLE INTERNET CONNECTION REQUIRED FOR SMOOTH PLAYBACK
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mt-1">
                For smooth, buffer-free 24/7 radio streaming and crystal-clear audio quality, please ensure you are connected to a fast & stable Wi-Fi or 4G/5G mobile network.
              </p>
            </div>
          </div>

          {/* Right Badge Pill */}
          <div className="shrink-0 font-mono text-xs font-bold text-amber-900 bg-white/90 px-4 py-2 rounded-2xl border border-amber-200 shadow-sm flex items-center space-x-2">
            <Signal className="w-4 h-4 text-emerald-600 animate-pulse" />
            <span>HQ AUDIO STREAM • RECOMMENDED 2MBPS+</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NetworkDisclaimer;
