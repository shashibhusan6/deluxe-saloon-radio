import React, { useState } from 'react';
import { ROTATIONS, SONGS, getActiveScheduleId } from '../data/songsData';
import { Play, Disc, ChevronDown, ChevronUp, Music } from 'lucide-react';

export function PlaylistGrid({ activeRotationId, onPlayRotation, onSelectSong, isPlaying }) {
  const currentISTScheduleId = getActiveScheduleId();
  const [expandedRotationIds, setExpandedRotationIds] = useState({});

  const toggleExpand = (rotationId) => {
    setExpandedRotationIds(prev => ({
      ...prev,
      [rotationId]: !prev[rotationId]
    }));
  };

  return (
    <section className="max-w-5xl mx-auto px-4 mb-16">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-200/80 pb-4 mb-8">
        <div>
          <div className="flex items-center space-x-2 text-rose-600 font-hindi text-2xl font-extrabold drop-shadow-sm">
            <span>प्लेलिस्ट् ({SONGS.length} गीत)</span>
          </div>
          <h2 className="font-retro-serif text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-wide">
            BARBERSHOP BANGERS CASSETTE SHELF
          </h2>
        </div>
        <p className="text-sm font-mono text-slate-700 mt-2 sm:mt-0 font-extrabold bg-white/80 px-3.5 py-1 rounded-full border border-slate-200/80 shadow-sm backdrop-blur-md">
          {SONGS.length} TOTAL TRACKS
        </p>
      </div>

      {/* Playlist Cassette Card Shelf Grid */}
      <div className="grid grid-cols-1 gap-8">
        {ROTATIONS.map((rotation) => {
          const rotationSongs = SONGS.filter((s) => s.rotationId === rotation.id);
          const isActive = rotation.id === activeRotationId;
          const isLiveNow = rotation.id === currentISTScheduleId;
          const isExpanded = !!expandedRotationIds[rotation.id];

          const visibleSongs = isExpanded ? rotationSongs : rotationSongs.slice(0, 4);

          return (
            <div
              key={rotation.id}
              className={`glass-panel rounded-3xl overflow-hidden transition-all duration-300 flex flex-col justify-between relative shadow-[0_16px_40px_rgba(0,0,0,0.06)] border ${
                isActive
                  ? 'border-rose-400 ring-2 ring-rose-400/40 scale-[1.01]'
                  : 'border-white/90 hover:border-slate-300'
              }`}
            >
              {/* Cassette Top Header Bar */}
              <div className="bg-slate-900 text-white px-5 py-3 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  {/* Spinning Reel Icon */}
                  <div className="p-1.5 bg-slate-800 rounded-full border border-slate-700">
                    <Disc className={`w-4 h-4 text-rose-500 ${isActive && isPlaying ? 'animate-spin-slow' : ''}`} />
                  </div>
                  <span className="font-mono text-xs font-extrabold tracking-wider text-rose-400">{rotation.timeSlot}</span>
                  {isLiveNow && (
                    <span className="font-mono text-[10px] bg-emerald-500 text-white font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                      ● LIVE SHIFT
                    </span>
                  )}
                </div>

                <span className="font-mono text-[11px] bg-rose-600 text-white px-3 py-1 rounded-full uppercase font-extrabold tracking-wider shadow-sm">
                  {rotation.coverTag}
                </span>
              </div>

              {/* Tape Body Glass */}
              <div className="p-6 flex-1 bg-white/60">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="font-hindi text-xl text-rose-600 font-extrabold block">{rotation.hindiName}</span>
                    <h3 className="font-retro-serif text-2xl font-extrabold text-slate-900 leading-snug">
                      {rotation.name}
                    </h3>
                  </div>
                  <span className="bg-slate-900 text-white font-mono text-xs font-extrabold px-3.5 py-1.5 rounded-full whitespace-nowrap shadow-md">
                    {rotationSongs.length} Songs
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mb-5 font-medium leading-relaxed">
                  {rotation.description}
                </p>

                {/* Track List Preview Container */}
                <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-4 mb-4 space-y-2 font-mono text-xs shadow-sm">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 uppercase tracking-wider font-extrabold mb-2 border-b border-slate-200/80 pb-2">
                    <span className="flex items-center space-x-1.5 text-slate-800">
                      <Music className="w-4 h-4 text-rose-600" />
                      <span>{isExpanded ? `ALL ${rotationSongs.length} SONGS IN CASSETTE` : `CASSETTE PREVIEW (showing 4 of ${rotationSongs.length})`}</span>
                    </span>
                    <span className="text-rose-600 font-black">{rotationSongs.length} TRACKS</span>
                  </div>

                  {/* Render Songs */}
                  <div className={`space-y-1 ${isExpanded ? 'max-h-[500px] overflow-y-auto pr-1' : ''}`}>
                    {visibleSongs.map((song, idx) => (
                      <div
                        key={song.id}
                        onClick={() => onSelectSong(song, rotationSongs)}
                        className="flex items-center justify-between hover:bg-slate-100/80 p-2 rounded-xl cursor-pointer group transition-colors"
                      >
                        <div className="truncate pr-2 flex items-center space-x-2.5">
                          <span className="text-rose-600 font-extrabold text-xs w-6 text-right shrink-0">{idx + 1}.</span>
                          <div className="truncate">
                            <span className="font-bold text-slate-900 group-hover:text-rose-600 transition-colors">{song.title}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 shrink-0">
                          <span className="text-slate-500 text-[11px] font-medium hidden sm:inline">{song.artist}</span>
                          <span className="text-slate-700 text-[10px] bg-slate-200/70 font-bold px-2 py-0.5 rounded-full">{song.duration}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Show More / Show Less Toggle Button */}
                  <div className="pt-2 border-t border-slate-200/80 text-center">
                    <button
                      onClick={() => toggleExpand(rotation.id)}
                      className="inline-flex items-center space-x-2 text-xs font-mono font-extrabold text-slate-700 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 px-4 py-1.5 rounded-full shadow-sm transition-all duration-150"
                    >
                      <span>{isExpanded ? `Collapse List (Show 4)` : `Show All ${rotationSongs.length} Songs`}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-rose-600" /> : <ChevronDown className="w-4 h-4 text-rose-600" />}
                    </button>
                  </div>

                </div>
              </div>

              {/* Tape Bottom Action Bar */}
              <div className="p-4 bg-white/90 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-600 font-mono uppercase tracking-wider">
                  {rotation.subtitle}
                </span>

                <button
                  onClick={() => onPlayRotation(rotation.id)}
                  className={`flex items-center space-x-2 px-6 py-2.5 rounded-full font-extrabold text-xs tracking-wider uppercase transition-all duration-200 shadow-md ${
                    isActive && isPlaying
                      ? 'bg-slate-900 text-white'
                      : 'liquid-gradient-btn text-white hover:brightness-110 active:scale-95'
                  }`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{isActive && isPlaying ? 'PLAYING NOW' : `LOAD & PLAY ALL ${rotationSongs.length}`}</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}
