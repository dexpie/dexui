# DexUI v2.0

Neo-Swiss Kinetic UI library, APK onboarding splash, animated avatars, & motion-crafted comic components untuk ekosistem **Dex** (`dexkomik.web.id`, `DexAnime`, `DexFilm`, `DexPDF`, `DexPie`).

## Struktur Folder

- `index.html` — Aplikasi showcase & dokumentasi interaktif (**28 komponen** + tokens).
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
  - `index.ts` — Barrel export.
- `public/` — Favicon SVG/PNG, Android Adaptive Icon (`v0.8.0`), 3 Android Launch Splash PNG (`1080×2400`: dark, cream, red), PWA manifest, OG Card (`1200×630`), dan Wrapped 2026 Story Poster (`1080×1920`).

## Penggunaan Cepat

```tsx
import {
  DexPollCard,
  DexCommentBox,
  DexProgressBar,
  DexModal,
  DexRankList,
} from "@/components/dexui";

<DexPollCard onVote={(id) => console.log("vote", id)} />
<DexCommentBox author="dexpie" chapter="Ch. 372" spoiler />
<DexProgressBar value={64} variant="runner" />
<DexModal open={open} onConfirm={join} onClose={close} />
<DexRankList onSelect={(item, rank) => console.log(rank, item.title)} />
```

## Palet Token

- Void Black: `#0A0A0D`
- Warm Cream: `#F6F2EB`
- Crimson: `#FF3B3B`
- Wrapped Yellow: `#FFD63B`
- Warm Gray: `#B8B2AA`
