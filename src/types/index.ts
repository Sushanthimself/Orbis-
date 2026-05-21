/**
 * Orbis Core Types
 */

// ─── User ───────────────────────────────────────────────
export interface OrbisUser {
  id: string;
  githubId?: string;
  githubUsername?: string;
  displayName: string;
  avatarUrl?: string;
  characterId: CharacterId;
  worldXp: number;
  currentLevel: number;
  createdAt: string;
  updatedAt: string;
}

// ─── World ──────────────────────────────────────────────
export interface WorldState {
  id: string;
  userId: string;
  unlockedLocations: LocationId[];
  activeLocation: LocationId;
  fogRevealed: Record<string, boolean>;
  dayNightCycle: 'dawn' | 'day' | 'dusk' | 'night';
  weather: WeatherType;
}

export type WeatherType = 'clear' | 'rain' | 'snow' | 'fog' | 'fireflies' | 'stars' | 'cloudy';

// ─── Locations ──────────────────────────────────────────
export type LocationId =
  | 'sky-library-roof'
  | 'spellbook-cafe'
  | 'observatory-terrace'
  | 'lantern-alley'
  | 'cloud-train-platform'
  | 'firefly-valley'
  | 'rainy-dorm-balcony'
  | 'ancient-algorithm-temple'
  | 'sleeping-dragon-lecture-hall'
  | 'exam-paper-bonfire'
  | 'moonlit-garden'
  | 'floating-archive';

export interface Location {
  id: LocationId;
  name: string;
  description: string;
  lore: string;
  unlockRequirement: UnlockRequirement;
  ambience: AmbienceProfile;
  weather: WeatherType;
  dayNightDefault: 'dawn' | 'day' | 'dusk' | 'night';
  colorPalette: {
    primary: string;
    secondary: string;
    accent: string;
    sky: string;
    ground: string;
  };
  mapPosition: { x: number; y: number };
  connections: LocationId[];
  isStarter: boolean;
}

export interface UnlockRequirement {
  type: 'xp' | 'streak' | 'commits' | 'problems' | 'projects' | 'sessions' | 'topics' | 'free';
  threshold: number;
  description: string;
  icon: string;
}

export interface AmbienceProfile {
  primaryLoop: string;
  secondaryLayers: string[];
  volume: number;
}

// ─── Characters ─────────────────────────────────────────
export type CharacterId =
  | 'sleep-deprived-mage'
  | 'quiet-archivist'
  | 'cloud-engineer'
  | 'forest-alchemist'
  | 'lantern-traveler'
  | 'night-owl-astronomer'
  | 'cyber-monk'
  | 'cafe-scholar';

export interface Character {
  id: CharacterId;
  name: string;
  title: string;
  description: string;
  personality: string;
  favoriteLocation: LocationId;
  colorAccent: string;
  emoji: string;
}

// ─── Progress ───────────────────────────────────────────
export type ProgressSource = 'github' | 'leetcode' | 'manual' | 'streak';

export interface ProgressEntry {
  id: string;
  userId: string;
  source: ProgressSource;
  activityType: string;
  xpEarned: number;
  metadata: Record<string, unknown>;
  createdAt: string;
}

export interface Streak {
  id: string;
  userId: string;
  streakType: string;
  currentCount: number;
  longestCount: number;
  lastActivityDate: string;
}

// ─── GitHub ─────────────────────────────────────────────
export interface GitHubStats {
  totalCommits: number;
  totalRepos: number;
  currentStreak: number;
  longestStreak: number;
  recentCommits: GitHubCommit[];
  topLanguages: string[];
}

export interface GitHubCommit {
  sha: string;
  message: string;
  date: string;
  repo: string;
}

// ─── LeetCode ───────────────────────────────────────────
export interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  recentSubmissions: LeetCodeSubmission[];
  topicBreakdown: Record<string, number>;
}

export interface LeetCodeSubmission {
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timestamp: string;
}

// ─── XP System ──────────────────────────────────────────
export interface XPConfig {
  githubCommit: number;
  githubPR: number;
  leetcodeEasy: number;
  leetcodeMedium: number;
  leetcodeHard: number;
  studySession: number;
  dailyStreak: number;
  weeklyStreak: number;
  projectComplete: number;
  topicMastery: number;
}

// ─── Navigation ─────────────────────────────────────────
export type RootStackParamList = {
  '(auth)/login': undefined;
  '(auth)/onboarding': undefined;
  '(tabs)': undefined;
  'location/[id]': { id: LocationId };
};
