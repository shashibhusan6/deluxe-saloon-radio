import React from 'react';
import { Scissors, Coffee, Mail, ShieldAlert, Heart, Wifi } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass-panel text-slate-800 border-t border-white/90 pt-12 pb-32 px-4 mt-auto relative z-10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-200/70">
        
        {/* Brand & Mission Column */}
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center space-x-2">
            <span className="font-hindi text-xl text-rose-600 font-extrabold">डीलक्स सैलून रेडियो स्टेशन</span>
          </div>
          <div className="font-retro-serif text-lg font-extrabold uppercase tracking-wider text-slate-900">
            DELUXE SALOON RADIO STATION
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
            A 24-hour web radio station broadcasting 90s & 2000s Bollywood hits non-stop across 4 daily shifts. A tribute to barbershop conversations, roadside dhabas, and transistor radio melodies.
          </p>
          <div className="flex items-center space-x-3 text-xs font-mono text-rose-600 font-bold">
            <span className="flex items-center space-x-1">
              <Scissors className="w-3.5 h-3.5 text-rose-600" />
              <span>HANDMADE CUTS</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1">
              <Coffee className="w-3.5 h-3.5 text-rose-600" />
              <span>CUTTING CHAI</span>
            </span>
          </div>
        </div>

        {/* Rotations Quick Links Column */}
        <div className="md:col-span-3 space-y-2 font-mono text-xs">
          <div className="font-extrabold text-slate-900 uppercase tracking-wider mb-2">24H DAILY SHIFTS</div>
          <ul className="space-y-1.5 text-slate-600 font-semibold">
            <li>• 06 AM - 12 PM: Morning Saloon</li>
            <li>• 12 PM - 06 PM: Afternoon Dhaba</li>
            <li>• 06 PM - 12 AM: Evening Highway</li>
            <li>• 12 AM - 06 AM: Late Night Bus</li>
          </ul>
        </div>

        {/* Contact & Disclaimer Column */}
        <div className="md:col-span-4 space-y-3">
          <div className="font-mono text-xs font-extrabold text-slate-900 uppercase tracking-wider">
            DISCLAIMER & NETWORK REQUIREMENT
          </div>
          
          <div className="bg-white/80 p-3 rounded-2xl border border-amber-200 text-[11px] text-slate-700 leading-normal flex items-start space-x-2.5 shadow-sm">
            <Wifi className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p>
              <strong className="text-slate-900 font-extrabold">Network Notice:</strong> High-speed Wi-Fi or 4G/5G internet is recommended for continuous, uninterrupted 24/7 audio streaming.
            </p>
          </div>

          <div className="bg-white/80 p-3.5 rounded-2xl border border-slate-200/80 text-[11px] text-slate-600 leading-normal flex items-start space-x-2.5 shadow-sm">
            <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <p>
              Audio streams seamlessly via YouTube's embedded Player API. No audio or video content is directly hosted or stored on this server. All rights belong to respective artists and copyright owners.
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs font-mono text-slate-700 font-medium">
            <Mail className="w-3.5 h-3.5 text-rose-600" />
            <span>Contact: </span>
            <a 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=singhashashibhusan6@gmail.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-rose-600 hover:underline font-bold"
            >
              singhashashibhusan6@gmail.com
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-5xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 font-medium gap-2">
        <div>
          © 1994 - {currentYear} Deluxe Saloon Radio • All rights reserved.
        </div>
        <div className="flex items-center space-x-1.5">
          <span>Crafted with nostalgia & 90s music</span>
          <Heart className="w-3.5 h-3.5 text-rose-600 fill-current" />
        </div>
      </div>
    </footer>
  );
}
