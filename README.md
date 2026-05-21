# 🌙 Orbis

> *"As I grow in real life, my world grows with me."*

**Orbis** is a cozy fantasy student world app where your real-life learning progress unlocks and expands a magical universe. Every GitHub commit builds a structure, every coding problem reveals a path, and every streak restores an ancient land.

## ✨ Features

- 🗺️ **Fantasy World Map** — Explorable 2D map with 12 magical locations
- 🐉 **Unique Locations** — Each with its own lore, ambience, and visual identity
- 🧙 **Character Archetypes** — 8 personality-based characters to identify with
- ⚡ **GitHub Integration** — Commits, streaks, and repos convert to world XP
- 📊 **LeetCode Sync** — Problem solving unlocks new regions
- 🎵 **Ambient Audio** — Per-location soundscapes and music
- 🌟 **XP & Level System** — Grow from Newcomer to Legend
- 🔮 **Fog Discovery** — Locations hidden behind fog, revealed through progress
- 🌙 **Day/Night Cycles** — Dynamic atmospheric changes
- ✨ **Firefly Effects** — Animated particle systems

## 🎨 Art Direction

Inspired by:
- Studio Ghibli atmosphere
- Cozy fantasy anime aesthetics
- Dreamy student-life environments
- Painterly pixel art
- Fantasy JRPG maps

## 🏗️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React Native + Expo | Cross-platform mobile framework |
| TypeScript | Type safety |
| Expo Router | File-based navigation |
| @shopify/react-native-skia | World rendering engine |
| react-native-reanimated | Animation system |
| react-native-gesture-handler | Touch interactions |
| expo-av | Audio system |
| Supabase | Backend (Auth, DB, Realtime) |
| Zustand | State management |

## 📦 Getting Started

```bash
# Install dependencies
npm install

# Start development
npx expo start

# Run on iOS
npx expo start --ios

# Run on Android
npx expo start --android
```

## 📁 Project Structure

```
orbis/
├── app/                    # Expo Router screens
│   ├── (auth)/             # Auth flow
│   │   ├── login.tsx       # Cinematic login
│   │   └── onboarding.tsx  # Character selection
│   ├── (tabs)/             # Main app tabs
│   │   ├── world.tsx       # Fantasy world map
│   │   ├── journal.tsx     # Progress journal
│   │   ├── character.tsx   # Character profile
│   │   └── settings.tsx    # Settings
│   └── _layout.tsx         # Root layout
├── src/
│   ├── theme/              # Design system
│   ├── stores/             # Zustand state
│   ├── services/           # API services
│   ├── data/               # Game data
│   └── types/              # TypeScript types
└── assets/                 # Images, audio, fonts
```

## 🌍 Locations

| Location | Unlock | Weather |
|----------|--------|---------|
| 🐉 Sleeping Dragon Lecture Hall | Free | Clear |
| ☕ Spellbook Café | 1st GitHub commit | Rain |
| 🏮 Lantern Alley | 10 commits | Fireflies |
| 🌧️ Rainy Dorm Balcony | 5 study sessions | Rain |
| 🔥 Exam Paper Bonfire | 500 XP | Clear |
| 📚 Sky Library Roof | 7-day streak | Cloudy |
| ⛩️ Ancient Algorithm Temple | Master a topic | Fog |
| 🚂 Cloud Train Platform | Complete a project | Fog |
| 🔭 Observatory Terrace | 50 problems | Stars |
| ✨ Firefly Valley | 30-day streak | Fireflies |
| 🌙 Moonlit Garden | 1,000 XP | Stars |
| 📖 Floating Archive | 100 commits | Cloudy |

## 🧙 Characters

- 📚 **The Quiet Archivist** — Keeper of Knowledge
- 🧙 **The Sleep-Deprived Mage** — Midnight Caster
- ☁️ **The Cloud Engineer** — Architect of Dreams
- 🧪 **The Forest Alchemist** — Brewer of Solutions
- 🏮 **The Lantern Traveler** — Wanderer of Paths
- 🌙 **The Night Owl Astronomer** — Reader of Stars
- 🧘 **The Cyber Monk** — Digital Sage
- ☕ **The Café Scholar** — Keeper of Comfort

## 📝 License

MIT
