/**
 * Orbis Progress Store
 */
import { create } from 'zustand';
import { GitHubStats, LeetCodeStats, ProgressEntry, Streak } from '../types';

interface ProgressState {
  worldXp: number;
  currentLevel: number;
  githubStats: GitHubStats | null;
  leetcodeStats: LeetCodeStats | null;
  recentProgress: ProgressEntry[];
  streaks: Streak[];
  isGithubConnected: boolean;
  isLeetcodeConnected: boolean;
  isSyncing: boolean;

  setWorldXp: (xp: number) => void;
  addXp: (amount: number) => void;
  setCurrentLevel: (level: number) => void;
  setGithubStats: (stats: GitHubStats) => void;
  setLeetcodeStats: (stats: LeetCodeStats) => void;
  addProgressEntry: (entry: ProgressEntry) => void;
  setStreaks: (streaks: Streak[]) => void;
  setGithubConnected: (connected: boolean) => void;
  setLeetcodeConnected: (connected: boolean) => void;
  setSyncing: (syncing: boolean) => void;
}

export const useProgressStore = create<ProgressState>((set) => ({
  worldXp: 0,
  currentLevel: 1,
  githubStats: null,
  leetcodeStats: null,
  recentProgress: [],
  streaks: [],
  isGithubConnected: false,
  isLeetcodeConnected: false,
  isSyncing: false,

  setWorldXp: (worldXp) => set({ worldXp }),
  addXp: (amount) => set((state) => ({ worldXp: state.worldXp + amount })),
  setCurrentLevel: (currentLevel) => set({ currentLevel }),
  setGithubStats: (githubStats) => set({ githubStats, isGithubConnected: true }),
  setLeetcodeStats: (leetcodeStats) => set({ leetcodeStats, isLeetcodeConnected: true }),
  addProgressEntry: (entry) =>
    set((state) => ({ recentProgress: [entry, ...state.recentProgress].slice(0, 50) })),
  setStreaks: (streaks) => set({ streaks }),
  setGithubConnected: (isGithubConnected) => set({ isGithubConnected }),
  setLeetcodeConnected: (isLeetcodeConnected) => set({ isLeetcodeConnected }),
  setSyncing: (isSyncing) => set({ isSyncing }),
}));
