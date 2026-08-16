import React, { useState } from 'react';
import { SONGS, ROTATIONS } from '../data/songsData';
import { Search, Play, Disc } from 'lucide-react';

export function TrackList({ currentTrack, onSelectSong, isPlaying }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRotationFilter, setSelectedRotationFilter] = useState('all');

  const filteredSongs = SONGS.filter((song) => {
    const matchesSearch =
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.movieOrAlbum.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRotation =
      selectedRotationFilter === 'all' || song.rotationId === selectedRotationFilter;

    return matchesSearch && matchesRotation;
  });

  return (
    <section className="max-w-5xl mx-auto px-4 mb-16">
      
      {/* Header & Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200/80 pb-4 mb-6 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-rose-600 font-hindi text-2xl font-extrabold drop-shadow-sm">
            <span>गीत सूची (संगीत डायरेक्टरी)</span>
          </div>
          <h2 className="font-retro-serif text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-wide">
            SALOON JUKEBOX SONG ARCHIVES
          </h2>
        </div>

        {/* Search Input & Rotation Filter */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search song, artist, film..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/80 border border-slate-200/80 text-slate-900 pl-10 pr-4 py-2 rounded-full text-xs font-mono font-bold placeholder-slate-400 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 shadow-sm backdrop-blur-md"
            />
          </div>

          {/* Filter Dropdown */}
          <select
            value={selectedRotationFilter}
            onChange={(e) => setSelectedRotationFilter(e.target.value)}
            className="w-full sm:w-auto bg-white/80 border border-slate-200/80 text-slate-800 px-4 py-2 rounded-full text-xs font-mono font-extrabold focus:outline-none focus:border-rose-500 shadow-sm backdrop-blur-md"
          >
            <option value="all">ALL ROTATIONS ({SONGS.length})</option>
            {ROTATIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Song Ledger Glass Container */}
      <div className="glass-panel rounded-3xl overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.06)] border border-white/90 relative">
        
        {/* Table Header */}
        <div className="grid grid-cols-12 bg-slate-900 text-white px-5 py-3.5 text-xs font-mono font-extrabold tracking-wider uppercase border-b border-slate-800">
          <div className="col-span-1 text-center">#</div>
          <div className="col-span-5 sm:col-span-4">TITLE & HINDI</div>
          <div className="col-span-4 sm:col-span-3">ARTIST</div>
          <div className="hidden sm:block col-span-3">FILM / ALBUM</div>
          <div className="col-span-2 sm:col-span-1 text-right">TIME</div>
        </div>

        {/* Song Rows */}
        <div className="divide-y divide-slate-200/60 bg-white/50">
          {filteredSongs.length > 0 ? (
            filteredSongs.map((song, index) => {
              const isCurrent = currentTrack && currentTrack.id === song.id;

              return (
                <div
                  key={song.id}
                  onClick={() => onSelectSong(song, filteredSongs)}
                  className={`grid grid-cols-12 items-center px-5 py-3.5 text-xs sm:text-sm cursor-pointer transition-colors duration-150 group ${
                    isCurrent
                      ? 'bg-rose-50/80 font-bold text-rose-700 border-l-4 border-rose-500'
                      : 'hover:bg-white/80'
                  }`}
                >
                  {/* Track Number / Play Indicator */}
                  <div className="col-span-1 text-center font-mono text-xs">
                    {isCurrent ? (
                      <Disc
                        className={`w-4 h-4 mx-auto text-rose-600 ${
                          isPlaying ? 'animate-spin-slow' : ''
                        }`}
                      />
                    ) : (
                      <span className="text-slate-400 font-extrabold group-hover:hidden">{index + 1}</span>
                    )}
                    {!isCurrent && (
                      <Play className="w-3.5 h-3.5 mx-auto hidden group-hover:block text-rose-600 fill-current" />
                    )}
                  </div>

                  {/* Title */}
                  <div className="col-span-5 sm:col-span-4 pr-2">
                    <div className="font-extrabold text-slate-900 group-hover:text-rose-600 truncate">
                      {song.title}
                    </div>
                  </div>

                  {/* Artist */}
                  <div className="col-span-4 sm:col-span-3 text-slate-600 font-medium truncate pr-2">
                    {song.artist}
                  </div>

                  {/* Film / Album */}
                  <div className="hidden sm:block col-span-3 text-slate-600 truncate pr-2">
                    <span className="font-bold text-slate-800">{song.movieOrAlbum}</span>
                    <span className="text-[11px] text-slate-400 ml-1.5 font-mono">({song.year})</span>
                  </div>

                  {/* Duration */}
                  <div className="col-span-2 sm:col-span-1 text-right font-mono text-xs font-black text-slate-800">
                    {song.duration}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-10 text-center text-sm text-slate-500 font-mono font-bold bg-white/50">
              No songs found matching your search term.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
