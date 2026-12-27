# DexUI v1.1

Neo-Swiss Kinetic UI library, APK onboarding splash, & brand kit untuk ekosistem **Dex** (`dexkomik.web.id`, `DexAnime`, `DexFilm`, `DexPDF`, `DexPie`).

## Struktur Folder

- `index.html` — Aplikasi showcase & dokumentasi interaktif (11 komponen + tokens, siap deploy statis).
- `src/components/` — Komponen React / Next.js + Tailwind tanpa dependency eksternal:
  - `DexMascot.tsx` — Maskot geometris miring (5 ekspresi, 4 colorway, cursor eye-tracking).
  - `DexLoader.tsx` — 4 animasi loading murni ikon tanpa loading bar (`peek`, `flip`, `sleepy`, `hop`).
  - `DexMotion.tsx` — `DexKineticGrid`, `DexMarquee`, `DexFeatureWheel`, `DexWaveField`.
  - `DexUIStates.tsx` — `Dex404`, `DexEmptyState`, `DexChapterEnd`, `DexTrackedLogo`, `DexChapterToast`.
  - `DexAppSplash.tsx` — Boot splash 3-cut (`~1.9s`) + onboarding 3 langkah interaktif untuk APK Android `v0.8.0`.
  - `index.ts` — Barrel export.
- `public/` — Favicon SVG/PNG, Android Adaptive Icon (`v0.8.0`), **3 Android Launch Splash PNG (`1080×2400`: dark, cream, red)**, PWA manifest, OG Card (`1200×630`), dan Wrapped 2026 Story Poster (`1080×1920`).

## Penggunaan Cepat (Next.js / React / Capacitor)

```tsx
import { DexAppSplash, DexMascot, DexLoader, DexKineticGrid, Dex404 } from "@/components/dexui";

<DexAppSplash
  version="v0.8.0"
  onComplete={(formats) => {
    localStorage.setItem("dex_formats", JSON.stringify(formats));
    router.replace("/");
  }}
/>
<DexLoader isLoading={loading} variant="peek" />
<DexMascot expression="wink" colorway="crimson" cursorTracking />
<DexKineticGrid />
<Dex404 onBack={() => router.push("/")} />
```

## Palet Token

- Void Black: `#0A0A0D`
- Warm Cream: `#F6F2EB`
- Crimson: `#FF3B3B`
- Wrapped Yellow: `#FFD63B`
- Warm Gray: `#B8B2AA`

## Deploy

`index.html` bersifat statis dan siap di-deploy langsung ke Cloud Run, Vercel, Cloudflare Pages, Netlify, atau GitHub Pages.
