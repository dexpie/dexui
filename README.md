# DexUI v2.5

Neo-Swiss Kinetic UI library, APK onboarding splash, animated avatars, rounded shapes, cute micro-interactions, reader flow, & choreographed kinetic auth forms untuk ekosistem **Dex** (`dexkomik.web.id`, `DexAnime`, `DexFilm`, `DexPDF`, `DexPie`).

## Struktur Folder

- `index.html` — Aplikasi showcase & dokumentasi interaktif (**48 komponen** + tokens).
- `vercel.json` — Konfigurasi statis agar Vercel menyajikan root `index.html`.
- `src/components/` — Komponen React / Next.js + Tailwind tanpa dependency eksternal:
  - `DexMascot.tsx` — Maskot geometris miring (5 ekspresi, 4 colorway, cursor eye-tracking).
  - `DexLoader.tsx` — 4 animasi loading murni ikon tanpa loading bar (`peek`, `flip`, `sleepy`, `hop`).
  - `DexMotion.tsx` — `DexKineticGrid`, `DexMarquee`, `DexFeatureWheel`, `DexWaveField`.
  - `DexUIStates.tsx` — `Dex404` (`grid`, `split`, `marquee`), `DexEmptyState`, `DexChapterEnd`, `DexTrackedLogo`, `DexChapterToast`.
  - `DexAppSplash.tsx` — Boot splash 3-cut (`~1.9s`) + onboarding 3 langkah interaktif untuk APK Android `v0.8.0`.
  - `DexInteractive.tsx` — `DexCommandPalette`, `DexDock`, `DexToggleTabs`, `DexReaderHUD`.
  - `DexExtras.tsx` — `DexAvatar`, `DexBadge`, `DexSkeletonCard` (3D tilt + Ben-Day halftone + slide-up CTA).
  - `DexCommunity.tsx` — `DexReactionBar` (ink-flood fill), `DexRating` (magnetic wave + verdict roll), `DexNotificationBell`, `DexCookieBanner` (reactive mascot), `DexMaintenance` (living kinetic poster).
  - `DexComicKit.tsx` — `DexPollCard` (perforated ballot + stamp), `DexCommentBox` (ink-wipe spoiler + burst ring), `DexProgressBar` (velocity runner), `DexModal` (choreographed dialog), `DexRankList` (gliding cursor + live poster sparkline).
  - `DexShapes.tsx` — `DexSpeechBubble`, `DexStreakDial`, `DexChapterPills`, `DexMoodFab`, `DexBookmarkStamp` (non-boxy organic rounded shapes).
  - `DexCute.tsx` — `DexThemeToggle`, `DexLikeOrb`, `DexSearchPill`, `DexVolumePill`, `DexScrollPet` (cute rounded micro-interactions).
  - `DexReaderFlow.tsx` — `DexReadingPill`, `DexPageFlipper`, `DexGenrePills`, `DexTimerOrb`, `DexDownloadPill` (reader flow rounded UI).
  - `DexAuth.tsx` — `DexLoginCard`, `DexRegisterCard`, `DexResetPassword`, `DexOtpVerify`, `DexNewPassword` (3D tilt, covering mascot paws, morphing CTA, paper-plane launch, domino OTP wave, confetti burst, & SVG draw checkmarks).
  - `index.ts` — Barrel export.
- `public/` — Favicon SVG/PNG, Android Adaptive Icon (`v0.8.0`), 3 Android Launch Splash PNG (`1080×2400`: dark, cream, red), PWA manifest, OG Card (`1200×630`), dan Wrapped 2026 Story Poster (`1080×1920`).

## Penggunaan Cepat

```tsx
import {
  DexLoginCard,
  DexRegisterCard,
  DexResetPassword,
  DexOtpVerify,
  DexNewPassword,
} from "@/components/dexui";

<DexLoginCard tone="cream" onSubmit={(data) => console.log(data)} />
<DexRegisterCard tone="cream" />
<DexResetPassword tone="cream" />
<DexOtpVerify tone="cream" onComplete={(code) => console.log(code)} />
<DexNewPassword tone="cream" />
```

## Palet Token

- Void Black: `#0A0A0D`
- Warm Cream: `#F6F2EB`
- Crimson: `#FF3B3B`
- Wrapped Yellow: `#FFD63B`
- Warm Gray: `#B8B2AA`
