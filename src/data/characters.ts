/**
 * Orbis Character Data
 */
import { Character } from '../types';
import { colors } from '../theme/colors';

export const characters: Character[] = [
  {
    id: 'quiet-archivist',
    name: 'The Quiet Archivist',
    title: 'Keeper of Knowledge',
    description: 'Finds peace in organizing and understanding.',
    personality: 'Thoughtful, meticulous, prefers the soft glow of a reading lamp.',
    favoriteLocation: 'sky-library-roof',
    colorAccent: colors.parchment,
    emoji: '📚',
  },
  {
    id: 'sleep-deprived-mage',
    name: 'The Sleep-Deprived Mage',
    title: 'Midnight Caster',
    description: 'Powers through the night fueled by determination and coffee.',
    personality: 'Passionate, relentless, slightly chaotic.',
    favoriteLocation: 'spellbook-cafe',
    colorAccent: colors.twilightPurple,
    emoji: '🧙',
  },
  {
    id: 'cloud-engineer',
    name: 'The Cloud Engineer',
    title: 'Architect of Dreams',
    description: 'Builds bridges between ideas like floating islands.',
    personality: 'Visionary, practical, endlessly curious.',
    favoriteLocation: 'cloud-train-platform',
    colorAccent: colors.cloudWhite,
    emoji: '☁️',
  },
  {
    id: 'forest-alchemist',
    name: 'The Forest Alchemist',
    title: 'Brewer of Solutions',
    description: 'Turns raw problems into elegant solutions.',
    personality: 'Patient, experimental, nature-loving.',
    favoriteLocation: 'ancient-algorithm-temple',
    colorAccent: colors.forestMoss,
    emoji: '🧪',
  },
  {
    id: 'lantern-traveler',
    name: 'The Lantern Traveler',
    title: 'Wanderer of Paths',
    description: 'Explores every path, leaving a trail of light.',
    personality: 'Adventurous, warm, a natural mentor.',
    favoriteLocation: 'lantern-alley',
    colorAccent: colors.lanternWarm,
    emoji: '🏮',
  },
  {
    id: 'night-owl-astronomer',
    name: 'The Night Owl Astronomer',
    title: 'Reader of Stars',
    description: 'Finds patterns in the cosmos and in code.',
    personality: 'Contemplative, brilliant, slightly mysterious.',
    favoriteLocation: 'observatory-terrace',
    colorAccent: colors.starlight,
    emoji: '🌙',
  },
  {
    id: 'cyber-monk',
    name: 'The Cyber Monk',
    title: 'Digital Sage',
    description: 'Practices focused coding with monk-like discipline.',
    personality: 'Calm, focused, minimalist.',
    favoriteLocation: 'ancient-algorithm-temple',
    colorAccent: colors.forestMist,
    emoji: '🧘',
  },
  {
    id: 'cafe-scholar',
    name: 'The Café Scholar',
    title: 'Keeper of Comfort',
    description: 'Believes the best ideas come with a warm drink.',
    personality: 'Warm, sociable, creative.',
    favoriteLocation: 'spellbook-cafe',
    colorAccent: colors.bonfireEmber,
    emoji: '☕',
  },
];

export const getCharacter = (id: string): Character | undefined =>
  characters.find((c) => c.id === id);
