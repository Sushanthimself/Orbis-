/**
 * Orbis XP Configuration & Milestones
 */
import { XPConfig } from '../types';

export const xpConfig: XPConfig = {
  githubCommit: 10,
  githubPR: 25,
  leetcodeEasy: 15,
  leetcodeMedium: 30,
  leetcodeHard: 60,
  studySession: 20,
  dailyStreak: 5,
  weeklyStreak: 50,
  projectComplete: 200,
  topicMastery: 100,
};

export const levelThresholds = [
  0, 100, 250, 500, 800, 1200, 1800, 2500, 3500, 5000,
  7000, 10000, 14000, 19000, 25000,
];

export const getLevelFromXP = (xp: number): number => {
  for (let i = levelThresholds.length - 1; i >= 0; i--) {
    if (xp >= levelThresholds[i]) return i + 1;
  }
  return 1;
};

export const getXPProgress = (xp: number): { current: number; next: number; progress: number } => {
  const level = getLevelFromXP(xp);
  const currentThreshold = levelThresholds[level - 1] || 0;
  const nextThreshold = levelThresholds[level] || levelThresholds[levelThresholds.length - 1];
  const progress = (xp - currentThreshold) / (nextThreshold - currentThreshold);
  return { current: currentThreshold, next: nextThreshold, progress: Math.min(progress, 1) };
};

export const levelTitles: Record<number, string> = {
  1: 'Newcomer',
  2: 'Apprentice',
  3: 'Student',
  4: 'Scholar',
  5: 'Adept',
  6: 'Sage',
  7: 'Enchanter',
  8: 'Arcanist',
  9: 'Luminary',
  10: 'Archmage',
  11: 'Dreamweaver',
  12: 'Worldshaper',
  13: 'Constellation',
  14: 'Eternal',
  15: 'Legend',
};
