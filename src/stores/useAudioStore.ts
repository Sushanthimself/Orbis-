/**
 * Orbis Audio Store
 */
import { create } from 'zustand';

interface AudioState {
  isMusicEnabled: boolean;
  isAmbientEnabled: boolean;
  masterVolume: number;
  musicVolume: number;
  ambientVolume: number;
  currentTrack: string | null;
  currentAmbience: string | null;
  isPlaying: boolean;

  setMusicEnabled: (enabled: boolean) => void;
  setAmbientEnabled: (enabled: boolean) => void;
  setMasterVolume: (volume: number) => void;
  setMusicVolume: (volume: number) => void;
  setAmbientVolume: (volume: number) => void;
  setCurrentTrack: (track: string | null) => void;
  setCurrentAmbience: (ambience: string | null) => void;
  setPlaying: (playing: boolean) => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  isMusicEnabled: true,
  isAmbientEnabled: true,
  masterVolume: 0.7,
  musicVolume: 0.5,
  ambientVolume: 0.6,
  currentTrack: null,
  currentAmbience: null,
  isPlaying: false,

  setMusicEnabled: (isMusicEnabled) => set({ isMusicEnabled }),
  setAmbientEnabled: (isAmbientEnabled) => set({ isAmbientEnabled }),
  setMasterVolume: (masterVolume) => set({ masterVolume }),
  setMusicVolume: (musicVolume) => set({ musicVolume }),
  setAmbientVolume: (ambientVolume) => set({ ambientVolume }),
  setCurrentTrack: (currentTrack) => set({ currentTrack }),
  setCurrentAmbience: (currentAmbience) => set({ currentAmbience }),
  setPlaying: (isPlaying) => set({ isPlaying }),
}));
