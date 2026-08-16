import React, { useState } from 'react';
import { Header } from './components/Header';
import { BarbershopHero } from './components/BarbershopHero';
import { NetworkDisclaimer } from './components/NetworkDisclaimer';
import { RadioTuner } from './components/RadioTuner';
import { PlaylistGrid } from './components/PlaylistGrid';
import { TrackList } from './components/TrackList';
import { AudioPlayer } from './components/AudioPlayer';
import { Footer } from './components/Footer';
import { useYouTubePlayer } from './hooks/useYouTubePlayer';

export function App() {
  const [activePage, setActivePage] = useState('radio'); // 'radio' | 'playlist'
  const [playlistTab, setPlaylistTab] = useState('shelf'); // 'shelf' | 'index'
  const playerProps = useYouTubePlayer();

  const handleSelectRotation = (rotationId) => {
    playerProps.playRotation(rotationId);
  };

  const handleSelectSong = (song, queue = null) => {
    playerProps.playSong(song, queue);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-rose-500 selection:text-white relative overflow-x-hidden">
      {/* Background Mesh Ambient Liquid Color Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-amber-200/40 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed top-[30%] right-[-10%] w-[55vw] h-[55vw] bg-rose-200/35 rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] left-[20%] w-[45vw] h-[45vw] bg-orange-200/30 rounded-full blur-[130px] pointer-events-none z-0"></div>

      {/* Top Barbershop Header & Page Navigation */}
      <Header activePage={activePage} setActivePage={setActivePage} />

      {/* Main Content Area */}
      <main className="flex-1 py-6 sm:py-8 relative z-10">
        {activePage === 'radio' ? (
          /* ================= PAGE 1: RADIO (HOME PAGE) ================= */
          <div className="space-y-8">
            {/* Barbershop Hero Showcase */}
            <BarbershopHero />

            {/* Interactive Radio AM/FM Tuner Dial */}
            <RadioTuner
              activeRotationId={playerProps.activeRotationId}
              onSelectRotation={handleSelectRotation}
              isPlaying={playerProps.isPlaying}
            />

            {/* Call to Action Card: Jump to Playlist Page */}
            <div className="max-w-5xl mx-auto px-4">
              <div className="glass-panel p-6 rounded-3xl border border-white/90 shadow-md text-center flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-left">
                  <span className="font-hindi text-rose-600 text-lg font-bold">संगीत डायरेक्टरी</span>
                  <h3 className="font-retro-serif text-xl sm:text-2xl font-black text-slate-900">
                    EXPLORE ALL 236 RETRO HITS ON CASSETTE SHELF
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium">
                    Browse songs grouped by Saloon Morning, Afternoon Dhaba, Evening Highway, and Late Night Bus.
                  </p>
                </div>
                <button
                  onClick={() => setActivePage('playlist')}
                  className="liquid-gradient-btn px-6 py-3 rounded-full text-white font-mono text-xs font-black uppercase tracking-wider shrink-0 shadow-lg hover:scale-105 transition-transform"
                >
                  GO TO PLAYLIST PAGE →
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ================= PAGE 2: PLAYLIST PAGE ================= */
          <div className="space-y-6">
            {/* Sub View Toggle: Cassette Shelf vs Full Jukebox Index */}
            <div className="max-w-5xl mx-auto px-4 flex justify-between items-center">
              <div className="inline-flex p-1 bg-white/80 border border-slate-200/80 rounded-full shadow-sm backdrop-blur-md">
                <button
                  onClick={() => setPlaylistTab('shelf')}
                  className={`px-5 py-2 rounded-full text-xs font-mono font-extrabold uppercase transition-all ${
                    playlistTab === 'shelf'
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  📼 CASSETTE SHELF
                </button>
                <button
                  onClick={() => setPlaylistTab('index')}
                  className={`px-5 py-2 rounded-full text-xs font-mono font-extrabold uppercase transition-all ${
                    playlistTab === 'index'
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  🎶 FULL SONG INDEX (236)
                </button>
              </div>

              <button
                onClick={() => setActivePage('radio')}
                className="text-xs font-mono font-bold text-rose-600 hover:text-rose-700 underline"
              >
                ← Back to Radio
              </button>
            </div>

            {/* Page 2 Content */}
            {playlistTab === 'shelf' ? (
              <PlaylistGrid
                activeRotationId={playerProps.activeRotationId}
                onPlayRotation={handleSelectRotation}
                onSelectSong={handleSelectSong}
                isPlaying={playerProps.isPlaying}
              />
            ) : (
              <TrackList
                currentTrack={playerProps.currentTrack}
                onSelectSong={handleSelectSong}
                isPlaying={playerProps.isPlaying}
              />
            )}
          </div>
        )}

        {/* Compact Network Connection Recommendation Bar (Lower Section) */}
        <NetworkDisclaimer />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Floating Bottom iOS Audio Player Dock */}
      <AudioPlayer playerProps={playerProps} />
    </div>
  );
}

export default App;
