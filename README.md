# Habit Streak

**Build habits. Track streaks. No subscriptions.**

A minimal habit tracker focused on streaks. Track daily habits and see how many days in a row you've kept them up. No account, no cloud, no tracking — everything stays on your device.

## Features

- **Add habits** with name, emoji, and color
- **Tap to check off** today's habit (with satisfying haptic feedback)
- **Streak counter** — shows current consecutive days prominently
- **Best streak** — tracks all-time best for each habit
- **Calendar heat map** — monthly grid showing completed days (like GitHub contributions)
- **Streak risk warning** — nudge when you're about to break a streak
- **Dark mode + light mode** — follows system preference

## Tech Stack

- React Native + Expo (SDK 54)
- TypeScript (strict mode)
- Expo Router for navigation
- AsyncStorage for local persistence
- expo-haptics for tactile feedback

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on iOS simulator
npx expo start --ios

# Run on Android emulator
npx expo start --android
```

## Project Structure

```
├── app/                    # Expo Router pages
│   ├── _layout.tsx         # Root navigation layout
│   ├── index.tsx           # Home screen (habit list)
│   ├── add.tsx             # Add new habit (modal)
│   ├── [id].tsx            # Habit detail (calendar, stats)
│   └── edit/[id].tsx       # Edit habit (modal)
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── HabitCard.tsx   # Habit list item with check/streak
│   │   ├── HabitCalendar.tsx # Monthly calendar heat map
│   │   ├── EmojiPicker.tsx # Emoji selection grid
│   │   ├── ColorPicker.tsx # Color selection
│   │   ├── StreakBadge.tsx # Streak number display
│   │   └── EmptyState.tsx  # Empty state CTA
│   ├── constants/          # Theme colors, defaults
│   ├── hooks/              # Custom hooks
│   │   ├── useHabits.ts    # Habit CRUD + streak logic
│   │   ├── useStorage.ts   # AsyncStorage wrapper
│   │   └── useColorScheme.ts # Theme colors hook
│   └── utils/
│       └── dates.ts        # Pure date math + streak calculation
├── app.json                # Expo config
├── eas.json                # EAS Build profiles
└── tsconfig.json           # TypeScript config (strict)
```

## Data Model

All data stored locally via AsyncStorage. No backend, no accounts.

```typescript
interface Habit {
  id: string;
  name: string;
  emoji: string;
  color: string;
  createdAt: string;       // ISO date
  completedDates: string[]; // Array of "YYYY-MM-DD"
}
```

## Building for Production

See [HANDOFF.md](./HANDOFF.md) for exact build and submission commands.

## Privacy

No data collection whatsoever. Everything stays on-device. See [PRIVACY-POLICY.md](./PRIVACY-POLICY.md).

## License

Proprietary — © Tom Murton 2026
