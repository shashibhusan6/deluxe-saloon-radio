import React from 'react';
import { Wifi, Signal } from 'lucide-react';

export function NetworkDisclaimer() {
  return (
    <div className="max-w-4xl mx-auto px-4 my-6">
      <div className="glass-panel py-2.5 px-4 sm:px-5 rounded-2xl sm:rounded-full border border-amber-300/50 bg-gradient-to-r from-amber-50/80 via-orange-50/60 to-rose-50/70 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-slate-700 font-medium">
        <div className="flex items-center space-x-2.5">
          <span className="p-1.5 bg-amber-500 text-white rounded-full shrink-0 shadow-xs">
            <Wifi className="w-3.5 h-3.5 animate-pulse" />
          </span>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-hindi font-bold text-amber-900">
              बिना रुकावट संगीत
            </span>
            <span className="text-[10px] font-mono font-extrabold text-amber-800 bg-amber-200/70 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Network Notice
            </span>
            <span className="text-slate-600">
              Stable Wi-Fi or 4G/5G recommended for smooth 24/7 radio streaming.
            </span>
          </div>
        </div>

        <div className="shrink-0 flex items-center space-x-1.5 font-mono text-[11px] font-bold text-amber-900 bg-white/80 px-3 py-1 rounded-full border border-amber-200/80 shadow-2xs">
          <Signal className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          <span>HQ 2MBPS+</span>
        </div>
      </div>
    </div>
  );
}

export default NetworkDisclaimer;

