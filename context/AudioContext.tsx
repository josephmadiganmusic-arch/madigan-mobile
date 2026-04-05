import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { Audio } from 'expo-av';
import type { MusicProduct } from '@/types';

interface AudioState {
  currentTrack: MusicProduct | null;
  isPlaying: boolean;
  progress: number;
  play: (track: MusicProduct) => Promise<void>;
  pause: () => Promise<void>;
  stop: () => Promise<void>;
}

const AudioContext = createContext<AudioState>({
  currentTrack: null,
  isPlaying: false,
  progress: 0,
  play: async () => {},
  pause: async () => {},
  stop: async () => {},
});

const PREVIEW_DURATION_MS = 30_000;

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<MusicProduct | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const soundRef = useRef<Audio.Sound | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const cleanup = useCallback(async () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (soundRef.current) {
      await soundRef.current.stopAsync();
      await soundRef.current.unloadAsync();
      soundRef.current = null;
    }
    setProgress(0);
    setIsPlaying(false);
  }, []);

  const play = useCallback(
    async (track: MusicProduct) => {
      await cleanup();

      if (!track.audioPreviewUrl) return;

      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
      });

      const { sound } = await Audio.Sound.createAsync(
        { uri: track.audioPreviewUrl },
        { shouldPlay: true }
      );

      soundRef.current = sound;
      setCurrentTrack(track);
      setIsPlaying(true);

      const startTime = Date.now();
      timerRef.current = setInterval(async () => {
        const elapsed = Date.now() - startTime;
        const pct = Math.min(elapsed / PREVIEW_DURATION_MS, 1);
        setProgress(pct);
        if (pct >= 1) {
          await cleanup();
          setCurrentTrack(null);
        }
      }, 200);

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          cleanup();
          setCurrentTrack(null);
        }
      });
    },
    [cleanup]
  );

  const pause = useCallback(async () => {
    if (soundRef.current) {
      await soundRef.current.pauseAsync();
      setIsPlaying(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, []);

  const stop = useCallback(async () => {
    await cleanup();
    setCurrentTrack(null);
  }, [cleanup]);

  return (
    <AudioContext.Provider value={{ currentTrack, isPlaying, progress, play, pause, stop }}>
      {children}
    </AudioContext.Provider>
  );
}

export const useAudio = () => useContext(AudioContext);
