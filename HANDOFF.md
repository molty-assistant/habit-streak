# Handoff — Build & Submit Commands

## Prerequisites

1. **EAS CLI** installed: `npm install -g eas-cli`
2. **Expo account** logged in: `eas login`
3. **Apple Developer account** configured in EAS
4. **Google Play Console** service account key at `./google-services.json`

---

## Development Build (test on simulator/device)

```bash
# iOS Simulator
eas build --profile development --platform ios

# Android (internal distribution)
eas build --profile development --platform android
```

## Preview Build (TestFlight / internal testing)

```bash
# iOS (generates .ipa for TestFlight)
eas build --profile preview --platform ios

# Android (generates .apk for side-loading)
eas build --profile preview --platform android
```

## Production Build

```bash
# iOS
eas build --profile production --platform ios

# Android
eas build --profile production --platform android

# Both at once
eas build --profile production --platform all
```

## Submit to Stores

### Before first submission:
1. **iOS:** Create the app in App Store Connect (bundle ID: `com.tommurton.habitstreak`)
2. **Android:** Create the app in Google Play Console (package: `com.tommurton.habitstreak`)
3. **Update eas.json:** Fill in `ascAppId` and `appleTeamId` for iOS

### Submit:

```bash
# iOS — submit latest build to App Store Connect
eas submit --platform ios --latest

# Android — submit latest build to Google Play
eas submit --platform android --latest

# Both
eas submit --platform all --latest
```

## App Store Checklist

### iOS (App Store Connect)
- [ ] App name: "Habit Streak"
- [ ] Subtitle: "Build habits. Track streaks."
- [ ] Category: Health & Fitness
- [ ] Price: Tier 2 (£1.49 / $1.99)
- [ ] Privacy policy URL (host PRIVACY-POLICY.md somewhere)
- [ ] Screenshots (6.7" iPhone, 6.5" iPhone, iPad)
- [ ] Description + keywords from STORE-LISTING.md
- [ ] Age rating: 4+
- [ ] No third-party content
- [ ] Review notes: "Simple habit tracker. All data stored locally. No account needed."

### Android (Google Play Console)
- [ ] App name: "Habit Streak"
- [ ] Short description from STORE-LISTING.md
- [ ] Full description from STORE-LISTING.md
- [ ] Category: Health & Fitness
- [ ] Price: £1.49 / $1.99
- [ ] Privacy policy URL
- [ ] Screenshots (phone + 7" tablet + 10" tablet)
- [ ] Content rating questionnaire
- [ ] Data safety: No data collected, no data shared

## Version Bumping

```bash
# Update version in app.json, then:
eas build --profile production --platform all
# buildNumber (iOS) and versionCode (Android) auto-increment
```

## Quick Test Locally

```bash
# Start dev server
npx expo start

# iOS simulator
npx expo start --ios

# Android emulator
npx expo start --android
```
