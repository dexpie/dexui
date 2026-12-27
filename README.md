# DexUI v1.3

Neo-Swiss Kinetic UI library, APK onboarding splash, animated avatars, & brand kit untuk ekosistem **Dex** (`dexkomik.web.id`, `DexAnime`, `DexFilm`, `DexPDF`, `DexPie`).

## Struktur Folder

- `index.html` — Aplikasi showcase & dokumentasi interaktif (**18 komponen** + tokens).
- `vercel.json` — Konfigurasi statis agar Vercel menyajikan root `index.html` (tidak auto-redirect output ke `public/`).
- `src/components/` — Komponen React / Next.js + Tailwind tanpa dependency eksternal:
  - `DexMascot.tsx` — Maskot geometris miring (5 ekspresi, 4 colorway, cursor eye-tracking).
  - `DexLoader.tsx` — 4 animasi loading murni ikon tanpa loading bar (`peek`, `flip`, `sleepy`, `hop`).
  - `DexMotion.tsx` — `DexKineticGrid`, `DexMarquee`, `DexFeatureWheel`, `DexWaveField`.
  - `DexUIStates.tsx` — **Redesigned `Dex404`** (`grid`, `split`, `marquee`), `DexEmptyState`, `DexChapterEnd`, `DexTrackedLogo`, `DexChapterToast`.
  - `DexAppSplash.tsx` — Boot splash 3-cut (`~1.9s`) + onboarding 3 langkah interaktif untuk APK Android `v0.8.0`.
  - `DexInteractive.tsx` — `DexCommandPalette`, `DexDock`, `DexToggleTabs`, `DexReaderHUD`.
  - `DexExtras.tsx` — `DexAvatar` (6 mood animasi, 6 palet, status dot), `DexBadge`, `DexSkeletonCard`.
  - `index.ts` — Barrel export.
- `public/` — Favicon SVG/PNG, Android Adaptive Icon (`v0.8.0`), 3 Android Launch Splash PNG (`1080×2400`: dark, cream, red), PWA manifest, OG Card (`1200×630`), dan Wrapped 2026 Story Poster (`1080×1920`).

## Penggunaan Cepat

```tsx
import {
  Dex404,
  DexAvatar,
  DexBadge,
  DexSkeletonCard,
  DexCommandPalette,
  DexDock,
} from "@/components/dexui";

<Dex404 variant="grid" onBack={() => router.push("/")} onSearch={() => router.push("/search")} />
<DexAvatar mood="cool" palette="crimson" status="online" size={72} />
<DexBadge label="HOT" tone="hot" pulse />
<DexSkeletonCard loading={isFetching} title="Blue Lock" chapter="Ch. 372" origin="JP" />
```

## Palet Token

- Void Black: `#0A0A0D`
- Warm Cream: `#F6F2EB`
- Crimson: `#FF3B3B`
- Wrapped Yellow: `#FFD63B`
- Warm Gray: `#B8B2AA`
