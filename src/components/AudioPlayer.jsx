import React from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  FastForward,
  Volume2,
  VolumeX,
  ExternalLink,
  Disc,
  Shuffle,
  Repeat,
  Repeat1,
  AlertCircle
} from 'lucide-react';

function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function AudioPlayer({
  playerProps: {
    isPlaying,
    isBuffering,
    currentTime,
    duration,
    volume,
    isMuted,
    currentTrack,
    playerError,
    isAutoSkipEnabled,
    toggleAutoSkip,
    isShuffle,
    toggleShuffle,
    repeatMode,
    toggleRepeatMode,
    togglePlayPause,
    nextTrack,
    prevTrack,
    seekTo,
    setVolumeLevel,
    toggleMute
  }
}) {
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  // External Links
  const searchQuery = currentTrack ? `${currentTrack.title} ${currentTrack.artist}` : '';
  const spotifyUrl = `https://open.spotify.com/search/${encodeURIComponent(searchQuery)}`;
  const ytMusicUrl = `https://music.youtube.com/search?q=${encodeURIComponent(searchQuery)}`;

  return (
    <>
      {/* Active viewport DOM element for YouTube Iframe player API mounting */}
      <div
        id="yt-hidden-audio-player"
        style={{
          position: 'fixed',
          bottom: '-400px',
          right: '-400px',
          width: '200px',
          height: '200px',
          opacity: 0.01,
          pointerEvents: 'none',
          zIndex: -1
        }}
      ></div>

      {/* Floating iOS Bottom Audio Player Dock */}
      <div className="fixed bottom-4 left-4 right-4 max-w-5xl mx-auto z-50 glass-dock rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] text-slate-900 border border-white/90 overflow-hidden">
        
        {/* Progress Bar (Liquid Gradient Track) */}
        <div
          className="w-full bg-slate-200/70 h-2 relative cursor-pointer group"
          onClick={(e) => {
            if (!duration || isNaN(duration) || duration <= 0) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const clickPos = (e.clientX - rect.left) / rect.width;
            seekTo(Math.max(0, Math.min(duration, clickPos * duration)));
          }}
        >
          <div
            className="liquid-gradient-btn h-full relative transition-all duration-150 rounded-r-full"
            style={{ width: `${progressPercent}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-rose-500 shadow-md scale-100 group-hover:scale-125 transition-transform"></div>
          </div>
        </div>

        {/* Error notification banner if YT video unavailable */}
        {playerError && (
          <div className="bg-rose-500 text-white text-xs px-4 py-1.5 flex items-center justify-center space-x-1.5 font-mono font-bold">
            <AlertCircle className="w-4 h-4 text-white" />
            <span>{playerError}</span>
          </div>
        )}

        <div className="px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Left: Track Information & Cassette Reel Animation */}
          <div className="flex items-center space-x-3.5 w-full sm:w-1/3 min-w-0">
            {/* Cassette Reel Glass Icon Box */}
            <div className="relative w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
              <div className={`flex space-x-1 ${isPlaying ? 'animate-spin-slow' : 'animate-spin-paused'}`}>
                <Disc className="w-6 h-6 text-rose-500" />
              </div>
            </div>

            {/* Title & Artist */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-sm text-slate-900 truncate leading-tight">
                  {currentTrack ? currentTrack.title : 'Select a Song'}
                </span>
                {currentTrack && (
                  <span className="font-hindi text-xs text-rose-600 font-bold shrink-0">
                    {currentTrack.hindiTitle}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 truncate font-semibold mt-0.5">
                {currentTrack ? `${currentTrack.artist} • ${currentTrack.movieOrAlbum}` : 'Deluxe Saloon'}
              </p>
            </div>
          </div>

          {/* Middle: Controls & Duration counter */}
          <div className="flex flex-col items-center justify-center w-full sm:w-1/3">
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Shuffle Button */}
              <button
                onClick={toggleShuffle}
                title={isShuffle ? 'Shuffle: ON (Click to turn off)' : 'Shuffle: OFF (Click to turn on)'}
                className={`p-2 rounded-full transition-all duration-150 relative ${
                  isShuffle
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Shuffle className="w-4 h-4" />
                {isShuffle && (
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-rose-500 rounded-full border border-white"></span>
                )}
              </button>

              {/* Prev Button */}
              <button
                onClick={prevTrack}
                title="Previous Track (or restart)"
                className="p-2 rounded-full text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                <SkipBack className="w-5 h-5 fill-current" />
              </button>

              {/* Play / Pause Toggle Button */}
              <button
                onClick={togglePlayPause}
                title={isPlaying ? 'Pause' : 'Play'}
                className="w-12 h-12 rounded-full liquid-gradient-btn text-white flex items-center justify-center transition-transform active:scale-95 shadow-lg border border-white/40"
              >
                {isBuffering ? (
                  <Disc className="w-6 h-6 animate-spin text-white" />
                ) : isPlaying ? (
                  <Pause className="w-6 h-6 fill-current" />
                ) : (
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                )}
              </button>

              {/* Next Button */}
              <button
                onClick={nextTrack}
                title="Next Track"
                className="p-2 rounded-full text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                <SkipForward className="w-5 h-5 fill-current" />
              </button>

              {/* Repeat / Loop Button */}
              <button
                onClick={toggleRepeatMode}
                title={
                  repeatMode === 'all'
                    ? 'Loop Playlist: ALL (Click for Loop 1)'
                    : repeatMode === 'one'
                    ? 'Loop Track: ONE (Click to turn off)'
                    : 'Repeat: OFF (Click to loop playlist)'
                }
                className={`p-2 rounded-full transition-all duration-150 relative ${
                  repeatMode !== 'off'
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {repeatMode === 'one' ? (
                  <Repeat1 className="w-4 h-4 text-rose-400" />
                ) : (
                  <Repeat className="w-4 h-4" />
                )}
                {repeatMode !== 'off' && (
                  <span className="absolute -top-1 -right-1 text-[9px] font-mono font-black bg-rose-500 text-white rounded-full px-1 py-0.5 leading-none shadow">
                    {repeatMode === 'one' ? '1' : '∞'}
                  </span>
                )}
              </button>

              {/* Auto-Skip Toggle Button */}
              <button
                onClick={toggleAutoSkip}
                title={isAutoSkipEnabled ? 'Auto-Skip: ON (Click to turn off)' : 'Auto-Skip: OFF (Click to turn on)'}
                className={`hidden md:flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all border ${
                  isAutoSkipEnabled
                    ? 'bg-rose-500 text-white border-rose-600 shadow-sm'
                    : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                }`}
              >
                <FastForward className={`w-3.5 h-3.5 ${isAutoSkipEnabled ? 'text-white' : 'text-slate-400'}`} />
                <span className="text-[10px] font-mono tracking-wider uppercase font-extrabold">
                  AUTO {isAutoSkipEnabled ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>

            {/* Time Counter & VU Equalizer Bars */}
            <div className="flex items-center space-x-2 font-mono text-[11px] text-slate-600 font-bold mt-1">
              {/* Animated VU Meter Bars */}
              <div className="flex items-end space-x-0.5 h-3.5 px-1 bg-slate-100 rounded border border-slate-200">
                <div className={`w-1 bg-rose-500 rounded-xs ${isPlaying ? 'animate-vu-1' : 'h-1'}`}></div>
                <div className={`w-1 bg-amber-500 rounded-xs ${isPlaying ? 'animate-vu-2' : 'h-1.5'}`}></div>
                <div className={`w-1 bg-rose-600 rounded-xs ${isPlaying ? 'animate-vu-3' : 'h-1'}`}></div>
              </div>
              <span>{formatTime(currentTime)}</span>
              <span className="text-slate-300">/</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Right: External Search Links & Volume Slider */}
          <div className="flex items-center justify-end space-x-4 w-full sm:w-1/3">
            
            {/* External Links to Spotify & YT Music */}
            <div className="flex items-center space-x-2 border-r border-slate-200 pr-3">
              <a
                href={spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Listen on Spotify"
                className="flex items-center space-x-1 text-[11px] font-mono font-bold bg-[#1DB954]/10 text-[#1DB954] hover:bg-[#1DB954] hover:text-white px-2.5 py-1 rounded-full border border-[#1DB954]/30 transition-colors"
              >
                <span>SPOTIFY</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <a
                href={ytMusicUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Listen on YouTube Music"
                className="flex items-center space-x-1 text-[11px] font-mono font-bold bg-[#FF0000]/10 text-[#FF0000] hover:bg-[#FF0000] hover:text-white px-2.5 py-1 rounded-full border border-[#FF0000]/30 transition-colors"
              >
                <span>YT MUSIC</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Volume Control */}
            <div className="flex items-center space-x-2 text-slate-700">
              <button
                onClick={toggleMute}
                className="p-1 hover:text-rose-600 transition-colors"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-rose-600" />
                ) : (
                  <Volume2 className="w-4 h-4 text-slate-700" />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolumeLevel(Number(e.target.value))}
                className="w-16 sm:w-20 accent-rose-500 cursor-pointer h-1.5 bg-slate-200 rounded-full"
              />
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
