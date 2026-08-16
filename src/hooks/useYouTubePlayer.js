import { useState, useEffect, useRef, useCallback } from 'react';
import { SONGS, getActiveScheduleId } from '../data/songsData';

export function useYouTubePlayer() {
  const [player, setPlayer] = useState(null);
  const [isApiReady, setIsApiReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);

  // Auto detect active IST time-slot schedule ID
  const initialRotationId = getActiveScheduleId();
  const [activeRotationId, setActiveRotationId] = useState(initialRotationId);
  const [queue, setQueue] = useState(() => SONGS.filter(s => s.rotationId === initialRotationId));
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [playerError, setPlayerError] = useState(null);

  const currentTrack = queue[currentTrackIndex] || SONGS[0];

  // Refs for stable callbacks
  const initialTrackIdRef = useRef(currentTrack.youtubeId);
  const queueRef = useRef(queue);
  const trackIndexRef = useRef(currentTrackIndex);
  const playerRef = useRef(player);
  const consecutiveErrorsRef = useRef(0);
  const fallbackIndexRef = useRef(0);

  const isPlayingRef = useRef(isPlaying);
  const autoSkipTimeoutRef = useRef(null);
  const isUserPausedRef = useRef(true);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Keep playback active on tab switching / visibility changes
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && !isUserPausedRef.current && isPlayingRef.current) {
        if (playerRef.current && playerRef.current.playVideo) {
          playerRef.current.playVideo();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Auto-Skip feature state & toggle (default true, persisted in localStorage)
  const [isAutoSkipEnabled, setIsAutoSkipEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('rm_auto_skip');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const isAutoSkipEnabledRef = useRef(isAutoSkipEnabled);

  useEffect(() => {
    isAutoSkipEnabledRef.current = isAutoSkipEnabled;
  }, [isAutoSkipEnabled]);

  const toggleAutoSkip = useCallback(() => {
    setIsAutoSkipEnabled(prev => {
      const next = !prev;
      try {
        localStorage.setItem('rm_auto_skip', JSON.stringify(next));
      } catch (e) {
        console.warn('Could not save auto skip preference:', e);
      }
      return next;
    });
  }, []);

  // Shuffle feature state & toggle (persisted in localStorage)
  const [isShuffle, setIsShuffle] = useState(() => {
    try {
      const saved = localStorage.getItem('rm_shuffle');
      return saved !== null ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });
  const isShuffleRef = useRef(isShuffle);

  useEffect(() => {
    isShuffleRef.current = isShuffle;
  }, [isShuffle]);

  const toggleShuffle = useCallback(() => {
    setIsShuffle(prev => {
      const next = !prev;
      try {
        localStorage.setItem('rm_shuffle', JSON.stringify(next));
      } catch (e) {
        console.warn('Could not save shuffle preference:', e);
      }
      return next;
    });
  }, []);

  // Repeat Mode state: 'all' (loop playlist) | 'one' (loop track) | 'off' (persisted in localStorage)
  const [repeatMode, setRepeatMode] = useState(() => {
    try {
      const saved = localStorage.getItem('rm_repeat');
      return saved !== null ? saved : 'all';
    } catch {
      return 'all';
    }
  });
  const repeatModeRef = useRef(repeatMode);

  useEffect(() => {
    repeatModeRef.current = repeatMode;
  }, [repeatMode]);

  const toggleRepeatMode = useCallback(() => {
    setRepeatMode(prev => {
      const modes = ['all', 'one', 'off'];
      const nextIdx = (modes.indexOf(prev) + 1) % modes.length;
      const next = modes[nextIdx];
      try {
        localStorage.setItem('rm_repeat', next);
      } catch (e) {
        console.warn('Could not save repeat mode preference:', e);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    trackIndexRef.current = currentTrackIndex;
  }, [currentTrackIndex]);

  useEffect(() => {
    playerRef.current = player;
  }, [player]);

  // Helper to determine next track index considering shuffle and repeat mode
  const getNextTrackIndex = useCallback((fromIndex = trackIndexRef.current) => {
    const qLen = queueRef.current.length;
    if (qLen <= 1) return 0;

    if (isShuffleRef.current) {
      let rand = Math.floor(Math.random() * qLen);
      if (rand === fromIndex && qLen > 1) {
        rand = (rand + 1) % qLen;
      }
      return rand;
    }

    const nextIdx = fromIndex + 1;
    if (nextIdx < qLen) return nextIdx;
    if (repeatModeRef.current === 'all') return 0;
    return -1; // End of queue reached when repeat is OFF
  }, []);

  // Load YouTube IFrame API Script
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      setIsApiReady(true);
      return;
    }

    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

    window.onYouTubeIframeAPIReady = () => {
      setIsApiReady(true);
    };
  }, []);

  // Initialize YT Player once API is ready
  useEffect(() => {
    if (!isApiReady || playerRef.current) return;

    const originUrl = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173';

    const newPlayer = new window.YT.Player('yt-hidden-audio-player', {
      height: '200',
      width: '200',
      videoId: initialTrackIdRef.current,
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        enablejsapi: 1,
        origin: originUrl,
        widget_referrer: originUrl
      },
      events: {
        onReady: (event) => {
          setPlayer(event.target);
          try {
            if (event.target.getIframe) {
              const iframe = event.target.getIframe();
              if (iframe) {
                iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
              }
            }
            if (event.target.unMute) event.target.unMute();
            if (event.target.setVolume) event.target.setVolume(80);
          } catch (e) {
            console.log('Player onReady configuration:', e);
          }
        },
        onStateChange: (event) => {
          if (event.data === window.YT.PlayerState.PLAYING) {
            setIsPlaying(true);
            setIsBuffering(false);
            setPlayerError(null);
            consecutiveErrorsRef.current = 0; // Reset error count on successful play
            fallbackIndexRef.current = 0;     // Reset song fallback index on successful play
            isUserPausedRef.current = false;
            if (event.target.getDuration) {
              setDuration(event.target.getDuration());
            }
          } else if (event.data === window.YT.PlayerState.PAUSED) {
            // Auto-resume playback if paused by browser background throttling / tab switching
            if (!isUserPausedRef.current && isPlayingRef.current) {
              setTimeout(() => {
                if (!isUserPausedRef.current && playerRef.current && playerRef.current.playVideo) {
                  playerRef.current.playVideo();
                }
              }, 150);
            } else {
              setIsPlaying(false);
              setIsBuffering(false);
            }
          } else if (event.data === window.YT.PlayerState.BUFFERING) {
            if (!isUserPausedRef.current) {
              setIsBuffering(true);
            }
          } else if (event.data === window.YT.PlayerState.ENDED) {
            setIsPlaying(false);
            consecutiveErrorsRef.current = 0;
            fallbackIndexRef.current = 0;
            isUserPausedRef.current = false;

            // 1. Loop Single Song ('one')
            if (repeatModeRef.current === 'one') {
              if (playerRef.current) {
                if (playerRef.current.seekTo) playerRef.current.seekTo(0);
                if (playerRef.current.playVideo) playerRef.current.playVideo();
                setIsPlaying(true);
              }
              return;
            }

            // 2. Auto-Advance (Shuffle or Next Song in Loop/Playlist)
            const nextIdx = getNextTrackIndex(trackIndexRef.current);
            if (nextIdx === -1) {
              // Reached end of queue with repeatMode OFF
              setIsPlaying(false);
              setIsBuffering(false);
              return;
            }

            setIsBuffering(true);
            setCurrentTrackIndex(nextIdx);
            const nextSong = queueRef.current[nextIdx];

            if (nextSong && playerRef.current) {
              if (playerRef.current.loadVideoById) {
                playerRef.current.loadVideoById(nextSong.youtubeId);
              }
              if (playerRef.current.playVideo) {
                playerRef.current.playVideo();
              }
              setIsPlaying(true);
            }
          }
        },
        onError: (event) => {
          console.warn('YouTube Player error code:', event.data);

          // If the user manually paused during auto-skipping, stop skipping immediately
          if (isUserPausedRef.current) {
            setIsPlaying(false);
            setIsBuffering(false);
            return;
          }

          const currentFailedSong = queueRef.current[trackIndexRef.current];
          const fallbacks = currentFailedSong && currentFailedSong.fallbackIds ? currentFailedSong.fallbackIds : [];

          // 1. Try Fallback Video IDs for the SAME song first
          if (currentFailedSong && fallbackIndexRef.current < fallbacks.length) {
            const altId = fallbacks[fallbackIndexRef.current];
            fallbackIndexRef.current += 1;

            console.log(`[Audio Engine] Swapping to fallback ID #${fallbackIndexRef.current} (${altId}) for "${currentFailedSong.title}"`);
            setPlayerError(`Swapping stream for "${currentFailedSong.title}"...`);
            setIsBuffering(true);

            if (playerRef.current && playerRef.current.loadVideoById) {
              playerRef.current.loadVideoById(altId);
              setIsPlaying(true);
            }
            return;
          }

          // 2. All fallbacks for current song exhausted -> check if Auto-Skip is enabled
          fallbackIndexRef.current = 0;
          consecutiveErrorsRef.current += 1;
          const failedTitle = currentFailedSong ? currentFailedSong.title : 'Selected track';

          if (!isAutoSkipEnabledRef.current) {
            setIsPlaying(false);
            setIsBuffering(false);
            setPlayerError(`"${failedTitle}" is unavailable. Auto-skip is turned OFF.`);
            return;
          }

          if (consecutiveErrorsRef.current <= 15) {
            setPlayerError(`"${failedTitle}" unavailable. Auto-skipping to next track...`);
            setIsBuffering(true);

            if (autoSkipTimeoutRef.current) {
              clearTimeout(autoSkipTimeoutRef.current);
            }

            autoSkipTimeoutRef.current = setTimeout(() => {
              autoSkipTimeoutRef.current = null;

              if (isUserPausedRef.current || !isAutoSkipEnabledRef.current) {
                setIsPlaying(false);
                setIsBuffering(false);
                return;
              }

              const nextIdx = getNextTrackIndex(trackIndexRef.current);
              if (nextIdx === -1) {
                setIsPlaying(false);
                setIsBuffering(false);
                return;
              }

              setCurrentTrackIndex(nextIdx);
              const nextSong = queueRef.current[nextIdx];

              if (nextSong && playerRef.current && playerRef.current.loadVideoById) {
                playerRef.current.loadVideoById(nextSong.youtubeId);
                setIsPlaying(true);
              }
            }, 800);
          } else {
            setIsPlaying(false);
            setIsBuffering(false);
            setPlayerError('Multiple tracks are unavailable. Please select another song or use Spotify / YT Music.');
          }
        }
      }
    });

    return () => {
      if (newPlayer && newPlayer.destroy) {
        newPlayer.destroy();
      }
    };
  }, [isApiReady, getNextTrackIndex]);

  // Time tracking interval
  useEffect(() => {
    let timer = null;
    if (isPlaying && player) {
      timer = setInterval(() => {
        if (player.getCurrentTime && player.getDuration) {
          setCurrentTime(player.getCurrentTime());
          setDuration(player.getDuration() || 0);
        }
      }, 500);
    } else {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isPlaying, player]);

  // 24-Hour Auto-Transition Timer (checks 6-hour shift schedules every 60 seconds)
  useEffect(() => {
    const checkScheduleShift = () => {
      const liveScheduleId = getActiveScheduleId();
      if (liveScheduleId !== activeRotationId) {
        setActiveRotationId(liveScheduleId);
        const newQueue = SONGS.filter(s => s.rotationId === liveScheduleId);
        if (newQueue.length > 0) {
          setQueue(newQueue);
          setCurrentTrackIndex(0);
          if (isPlaying && playerRef.current && playerRef.current.loadVideoById) {
            playerRef.current.loadVideoById(newQueue[0].youtubeId);
          }
        }
      }
    };

    const interval = setInterval(checkScheduleShift, 60000);
    return () => clearInterval(interval);
  }, [activeRotationId, isPlaying]);

  // Global user interaction listener to unmute audio if playback is already active
  useEffect(() => {
    const handleUserInteraction = () => {
      if (playerRef.current && isPlayingRef.current && !isUserPausedRef.current) {
        try {
          if (playerRef.current.unMute) playerRef.current.unMute();
          if (playerRef.current.setVolume) playerRef.current.setVolume(80);
        } catch (e) {
          console.warn('User interaction unmute error:', e);
        }
      }
    };

    window.addEventListener('pointerdown', handleUserInteraction);
    window.addEventListener('touchstart', handleUserInteraction);
    window.addEventListener('click', handleUserInteraction);
    window.addEventListener('keydown', handleUserInteraction);

    return () => {
      window.removeEventListener('pointerdown', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      window.removeEventListener('click', handleUserInteraction);
      window.removeEventListener('keydown', handleUserInteraction);
    };
  }, []);

  // Helper to clear pending auto-skips
  const clearPendingAutoSkip = () => {
    if (autoSkipTimeoutRef.current) {
      clearTimeout(autoSkipTimeoutRef.current);
      autoSkipTimeoutRef.current = null;
    }
  };

  // Controls
  const togglePlayPause = useCallback(() => {
    clearPendingAutoSkip();
    consecutiveErrorsRef.current = 0;

    if (isPlaying) {
      isUserPausedRef.current = true;
      if (player && player.pauseVideo) {
        player.pauseVideo();
      }
      setIsPlaying(false);
      setIsBuffering(false);
    } else {
      isUserPausedRef.current = false;
      if (player && player.playVideo) {
        player.playVideo();
      }
      setIsPlaying(true);
    }
  }, [player, isPlaying]);

  const playSong = useCallback((song, newQueue = null) => {
    clearPendingAutoSkip();
    isUserPausedRef.current = false;
    consecutiveErrorsRef.current = 0;
    fallbackIndexRef.current = 0;
    setPlayerError(null);

    let targetQueue = queue;
    if (newQueue) {
      targetQueue = newQueue;
      setQueue(newQueue);
    }
    const idx = targetQueue.findIndex(s => s.id === song.id);
    const targetIdx = idx !== -1 ? idx : 0;
    setCurrentTrackIndex(targetIdx);
    setActiveRotationId(song.rotationId || activeRotationId);

    if (player && player.loadVideoById) {
      player.loadVideoById(song.youtubeId);
      if (player.playVideo) player.playVideo();
      setIsPlaying(true);
    }
  }, [player, queue, activeRotationId]);

  const playRotation = useCallback((rotationId, startIndex = 0) => {
    clearPendingAutoSkip();
    isUserPausedRef.current = false;
    consecutiveErrorsRef.current = 0;
    fallbackIndexRef.current = 0;
    setPlayerError(null);
    setActiveRotationId(rotationId);

    const rotationSongs = SONGS.filter(s => s.rotationId === rotationId);
    if (!rotationSongs.length) return;

    setQueue(rotationSongs);
    const targetIdx = Math.min(startIndex, rotationSongs.length - 1);
    setCurrentTrackIndex(targetIdx);

    const song = rotationSongs[targetIdx];
    if (player && player.loadVideoById) {
      player.loadVideoById(song.youtubeId);
      if (player.playVideo) player.playVideo();
      setIsPlaying(true);
    }
  }, [player]);

  const nextTrack = useCallback(() => {
    if (!queue.length) return;
    clearPendingAutoSkip();
    isUserPausedRef.current = false;
    consecutiveErrorsRef.current = 0;
    fallbackIndexRef.current = 0;
    setPlayerError(null);

    let nextIdx = (currentTrackIndex + 1) % queue.length;
    if (isShuffle) {
      let rand = Math.floor(Math.random() * queue.length);
      if (rand === currentTrackIndex && queue.length > 1) {
        rand = (rand + 1) % queue.length;
      }
      nextIdx = rand;
    }

    setCurrentTrackIndex(nextIdx);
    const song = queue[nextIdx];
    if (player && player.loadVideoById) {
      player.loadVideoById(song.youtubeId);
      if (player.playVideo) player.playVideo();
      setIsPlaying(true);
    }
  }, [player, currentTrackIndex, queue, isShuffle]);

  const prevTrack = useCallback(() => {
    if (!queue.length) return;
    clearPendingAutoSkip();
    isUserPausedRef.current = false;
    consecutiveErrorsRef.current = 0;
    fallbackIndexRef.current = 0;
    setPlayerError(null);

    // Restart track if played > 3 seconds
    if (currentTime > 3 && player && player.seekTo) {
      player.seekTo(0);
      if (player.playVideo) player.playVideo();
      setCurrentTime(0);
      return;
    }

    let prevIdx = (currentTrackIndex - 1 + queue.length) % queue.length;
    if (isShuffle) {
      let rand = Math.floor(Math.random() * queue.length);
      if (rand === currentTrackIndex && queue.length > 1) {
        rand = (rand - 1 + queue.length) % queue.length;
      }
      prevIdx = rand;
    }

    setCurrentTrackIndex(prevIdx);
    const song = queue[prevIdx];
    if (player && player.loadVideoById) {
      player.loadVideoById(song.youtubeId);
      if (player.playVideo) player.playVideo();
      setIsPlaying(true);
    }
  }, [player, currentTrackIndex, queue, currentTime, isShuffle]);

  const seekTo = useCallback((seconds) => {
    if (player && player.seekTo) {
      player.seekTo(seconds, true);
      setCurrentTime(seconds);
    }
  }, [player]);

  const handleVolumeChange = useCallback((newVol) => {
    setVolume(newVol);
    if (player && player.setVolume) {
      player.setVolume(newVol);
      if (newVol > 0 && isMuted) {
        player.unMute();
        setIsMuted(false);
      }
    }
  }, [player, isMuted]);

  const toggleMute = useCallback(() => {
    if (!player) return;
    if (isMuted) {
      player.unMute();
      setIsMuted(false);
    } else {
      player.mute();
      setIsMuted(true);
    }
  }, [player, isMuted]);

  return {
    player,
    isApiReady,
    isPlaying,
    isBuffering,
    currentTime,
    duration,
    volume,
    isMuted,
    activeRotationId,
    queue,
    currentTrackIndex,
    currentTrack,
    playerError,
    isAutoSkipEnabled,
    toggleAutoSkip,
    isShuffle,
    toggleShuffle,
    repeatMode,
    toggleRepeatMode,
    togglePlayPause,
    playSong,
    playRotation,
    nextTrack,
    prevTrack,
    seekTo,
    setVolumeLevel: handleVolumeChange,
    toggleMute
  };
}
