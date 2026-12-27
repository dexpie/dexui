# DexUI v1.2

Neo-Swiss Kinetic UI library, APK onboarding splash, & brand kit untuk ekosistem **Dex** (`dexkomik.web.id`, `DexAnime`, `DexFilm`, `DexPDF`, `DexPie`).

## Struktur Folder

- `index.html` — Aplikasi showcase & dokumentasi interaktif (**15 komponen** + tokens).
- `vercel.json` — Konfigurasi statis agar Vercel menyajikan root `index.html` (tidak auto-redirect output ke `public/`).
- `src/components/` — Komponen React / Next.js + Tailwind tanpa dependency eksternal:
  - `DexMascot.tsx` — Maskot geometris miring (5 ekspresi, 4 colorway, cursor eye-tracking).
  - `DexLoader.tsx` — 4 animasi loading murni ikon tanpa loading bar (`peek`, `flip`, `sleepy`, `hop`).
  - `DexMotion.tsx` — `DexKineticGrid`, `DexMarquee`, `DexFeatureWheel`, `DexWaveField`.
  - `DexUIStates.tsx` — `Dex404`, `DexEmptyState`, `DexChapterEnd`, `DexTrackedLogo`, `DexChapterToast`.
  - `DexAppSplash.tsx` — Boot splash 3-cut (`~1.9s`) + onboarding 3 langkah interaktif untuk APK Android `v0.8.0`.
  - `DexInteractive.tsx` — `DexCommandPalette`, `DexDock`, `DexToggleTabs`, `DexReaderHUD`.
  - `index.ts` — Barrel export.
- `public/` — Favicon SVG/PNG, Android Adaptive Icon (`v0.8.0`), 3 Android Launch Splash PNG (`1080×2400`: dark, cream, red), PWA manifest, OG Card (`1200×630`), dan Wrapped 2026 Story Poster (`1080×1920`).

## Penggunaan Cepat (Next.js / React / Capacitor)

```tsx
import {
  DexAppSplash,
  DexCommandPalette,
  DexDock,
  DexToggleTabs,
  DexReaderHUD,
  DexMascot,
  DexLoader,
} from "@/components/dexui";

<DexLoader isLoading={loading} variant="peek" />
<DexMascot expression="wink" colorway="crimson" cursorTracking />
<DexCommandPalette open={open} onSelect={(item) => router.push("/" + item.id)} />
<DexDock />
<DexToggleTabs options={["All", "Manga", "Manhwa", "Manhua"] as const} value={fmt} onChange={setFmt} />
<DexReaderHUD chapter={240} />
```

## Palet Token

- Void Black: `#0A0A0D`
- Warm Cream: `#F6F2EB`
- Crimson: `#FF3B3B`
- Wrapped Yellow: `#FFD63B`
- Warm Gray: `#B8B2AA`

## Deploy

Sudah termasuk `vercel.json` (`outputDirectory: "."`) agar deploy otomatis di Vercel langsung menyajikan `index.html`.
