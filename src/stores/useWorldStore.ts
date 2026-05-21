/**
 * Orbis World Store
 */
import { create } from 'zustand';
import { LocationId, WeatherType, WorldState } from '../types';

interface WorldStoreState {
  worldState: WorldState | null;
  isMapReady: boolean;
  viewMode: 'map' | 'globe';
  selectedLocation: LocationId | null;
  
  setWorldState: (state: WorldState) => void;
  setMapReady: (ready: boolean) => void;
  setViewMode: (mode: 'map' | 'globe') => void;
  selectLocation: (id: LocationId | null) => void;
  unlockLocation: (id: LocationId) => void;
  setActiveLocation: (id: LocationId) => void;
  setWeather: (weather: WeatherType) => void;
  revealFog: (regionId: string) => void;
}

export const useWorldStore = create<WorldStoreState>((set) => ({
  worldState: null,
  isMapReady: false,
  viewMode: 'map',
  selectedLocation: null,

  setWorldState: (worldState) => set({ worldState }),
  setMapReady: (isMapReady) => set({ isMapReady }),
  setViewMode: (viewMode) => set({ viewMode }),
  selectLocation: (selectedLocation) => set({ selectedLocation }),
  
  unlockLocation: (id) =>
    set((state) => {
      if (!state.worldState) return state;
      const unlocked = state.worldState.unlockedLocations;
      if (unlocked.includes(id)) return state;
      return {
        worldState: {
          ...state.worldState,
          unlockedLocations: [...unlocked, id],
        },
      };
    }),

  setActiveLocation: (id) =>
    set((state) => {
      if (!state.worldState) return state;
      return { worldState: { ...state.worldState, activeLocation: id } };
    }),

  setWeather: (weather) =>
    set((state) => {
      if (!state.worldState) return state;
      return { worldState: { ...state.worldState, weather } };
    }),

  revealFog: (regionId) =>
    set((state) => {
      if (!state.worldState) return state;
      return {
        worldState: {
          ...state.worldState,
          fogRevealed: { ...state.worldState.fogRevealed, [regionId]: true },
        },
      };
    }),
}));
