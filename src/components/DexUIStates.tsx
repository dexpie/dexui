"use client";

import { useEffect, useRef, useState } from "react";

/* Shared clean tilted geometric mascot used across all DexKomik UI states */
function CatMark({
  body = "#110909",
  eyes = "#F6F2EB",
  size = 52,
  eyeOffset = { x: 0, y: 0 },
  wink = false,
  upsideDown = false,
  tilt = 8,
  earClass = "",
  eyeClass = "",
}: {
  body?: string;
  eyes?: string;
  size?: number;
  eyeOffset?: { x: number; y: number };
  wink?: boolean;
  upsideDown?: boolean;
  tilt?: number;
  earClass?: string;
  eyeClass?: string;
}) {
  return (
    <svg
      viewBox="-65 -72 130 144"
      width={size}
      height={Math.round(size * 1.1)}
      aria-hidden="true"
    >
      <g transform={`rotate(${upsideDown ? 180 : tilt})`}>
        <path d="M -29 -32 L -25 -54 L -8 -38 Z" fill={body} />
        <g className={earClass}>
          <path d="M 29 -32 L 25 -54 L 8 -38 Z" fill={body} />
        </g>
        <rect x="-32" y="-42" width="64" height="88" rx="18" ry="18" fill={body} />
        <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
          <g className={eyeClass}>
            <rect x="-15" y={upsideDown ? -12 : -22} width="9" height="17" rx="4.5" fill={eyes} />
            <rect
              x="6"
              y={wink ? -16 : upsideDown ? -12 : -22}
              width="9"
              height={wink ? 5 : 17}
              rx="4.5"
              fill={eyes}
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

/* 1. 404 / Not Found Page — Neo-Swiss Poster Redesign (3 variants) */
export type Dex404Variant = "grid" | "split" | "marquee";

const ERR_GRID_ROWS = ["4 0 4", "NO#T ", "FOUND"];
const ERR_GRID_PAL = ["rbcrb", "cbkrg", "grbyc"];
const ERR_TILE_CLS: Record<string, string> = {
  r: "bg-[#FF3B3B] text-[#0A0A0D]",
  c: "bg-[#F6F2EB] text-[#0A0A0D]",
  b: "bg-[#0A0A0D] text-[#F6F2EB]",
  y: "bg-[#FFD63B] text-[#0A0A0D]",
  g: "bg-[#B8B2AA] text-[#0A0A0D]",
  k: "bg-[#0A0A0D] text-[#F6F2EB]",
};

export function Dex404({
  variant = "grid",
  message = "Halaman ini nggak ketemu.",
  ctaLabel = "Kembali",
  searchLabel = "Cari Komik",
  onBack,
  onSearch,
}: {
  variant?: Dex404Variant;
  message?: string;
  ctaLabel?: string;
  searchLabel?: string;
  onBack?: () => void;
  onSearch?: () => void;
}) {
  const animCss = (
    <style>{`
      @keyframes dk-look { 0%,100% { transform: translate(0,0); } 22%,38% { transform: translate(-6px,-1px); } 60%,76% { transform: translate(6px,-1px); } }
      @keyframes dk-blink404 { 0%,42%,48%,90%,96%,100% { transform: scaleY(1); } 45%,93% { transform: scaleY(0.12); } }
      @keyframes dk-mq404-l { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      @keyframes dk-mq404-r { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      .dk-look { animation: dk-look 2.6s ease-in-out infinite; }
      .dk-blink404 { transform-box: fill-box; transform-origin: center; animation: dk-blink404 3.4s ease-in-out infinite; }
      .dk-mq404-l { animation: dk-mq404-l 7s linear infinite; }
      .dk-mq404-r { animation: dk-mq404-r 7s linear infinite; }
      @media (prefers-reduced-motion: reduce) {
        .dk-look, .dk-blink404, .dk-mq404-l, .dk-mq404-r { animation: none !important; }
      }
    `}</style>
  );

  /* Variant A: Brutalist 5×3 Swiss Tile Poster (default) */
  if (variant === "grid") {
    return (
      <div className="w-full min-h-[70vh] bg-[#0A0A0D] text-[#F6F2EB] flex flex-col justify-between border border-white/15 overflow-hidden">
        {animCss}
        <div className="grid grid-cols-5 grid-rows-3 flex-1 min-h-[340px]">
          {ERR_GRID_ROWS.flatMap((row, r) =>
            row.split("").map((ch, c) => {
              if (r === 1 && c === 2) {
                return (
                  <div
                    key={`${r}-${c}`}
                    className="bg-[#0A0A0D] border border-[#0A0A0D] grid place-items-center"
                  >
                    <CatMark body="#F6F2EB" eyes="#0A0A0D" size={56} upsideDown eyeClass="dk-look" />
                  </div>
                );
              }
              return (
                <div
                  key={`${r}-${c}`}
                  className={`border border-[#0A0A0D] grid place-items-center text-4xl sm:text-7xl font-black tracking-tighter select-none ${ERR_TILE_CLS[ERR_GRID_PAL[r][c]]}`}
                >
                  {ch === "#" ? "" : ch.trim()}
                </div>
              );
            })
          )}
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 bg-[#0A0A0D] border-t border-white/15">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
            <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#FF3B3B]">
              ERR · 404
            </span>
            <span className="text-xs font-semibold text-white/75">{message}</span>
          </div>
          <div className="flex items-center gap-2">
            {onSearch && (
              <button
                onClick={onSearch}
                className="px-4 py-2 border border-white/25 text-xs font-bold uppercase tracking-[0.12em] text-white hover:border-white cursor-pointer transition"
              >
                {searchLabel}
              </button>
            )}
            <button
              onClick={onBack}
              className="px-5 py-2 bg-[#FF3B3B] text-[#0A0A0D] text-xs font-black uppercase tracking-[0.12em] hover:opacity-90 cursor-pointer transition"
            >
              ← {ctaLabel}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* Variant B: Giant Cream Crosshair Split Poster */
  if (variant === "split") {
    return (
      <div
        className="relative w-full min-h-[70vh] bg-[#F6F2EB] text-[#0A0A0D] flex flex-col justify-between overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(10,10,13,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,13,0.065) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          backgroundPosition: "center",
        }}
      >
        {animCss}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#0A0A0D]/15" />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-[#0A0A0D]/15" />

        <div className="relative z-10 flex items-center justify-between px-6 py-5 font-mono text-xs font-bold tracking-[0.16em] text-[#0A0A0D]/55">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF3B3B]" />
            ERR.404
          </span>
          <span>DEXKOMIK.WEB.ID</span>
        </div>

        <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-5 px-4 select-none">
          <span className="text-[112px] sm:text-[180px] font-black tracking-[-0.06em] leading-none">
            4
          </span>
          <div className="w-[92px] h-[92px] sm:w-[138px] sm:h-[138px] rounded-[24px] sm:rounded-[34px] bg-[#FF3B3B] -rotate-6 flex items-center justify-center">
            <CatMark body="#110909" eyes="#F6F2EB" size={68} upsideDown eyeClass="dk-look" />
          </div>
          <span className="text-[112px] sm:text-[180px] font-black tracking-[-0.06em] leading-none">
            4
          </span>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-5 border-t border-[#0A0A0D]/15 bg-[#F6F2EB]">
          <span className="text-sm font-bold tracking-tight">{message}</span>
          <div className="flex items-center gap-2">
            {onSearch && (
              <button
                onClick={onSearch}
                className="px-4 py-2 border border-[#0A0A0D]/30 text-xs font-bold uppercase tracking-[0.12em] cursor-pointer hover:border-[#0A0A0D]"
              >
                {searchLabel}
              </button>
            )}
            <button
              onClick={onBack}
              className="px-5 py-2 bg-[#0A0A0D] text-[#F6F2EB] text-xs font-black uppercase tracking-[0.12em] cursor-pointer hover:bg-[#FF3B3B] transition-colors"
            >
              ← {ctaLabel}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* Variant C: Hard-Contrast Dual Edge Marquee */
  return (
    <div className="relative w-full min-h-[70vh] bg-[#0A0A0D] text-[#F6F2EB] flex flex-col items-center justify-center overflow-hidden px-6 text-center">
      {animCss}
      <div className="dk-mq404-l absolute top-3 left-0 flex whitespace-nowrap text-6xl sm:text-8xl font-black tracking-tighter leading-none text-[#FF3B3B] select-none">
        <span>404 · NOT FOUND · 404 · NOT FOUND · &nbsp;</span>
        <span>404 · NOT FOUND · 404 · NOT FOUND · &nbsp;</span>
      </div>
      <div className="dk-mq404-r absolute bottom-3 left-0 flex whitespace-nowrap text-6xl sm:text-8xl font-black tracking-tighter leading-none text-[#FF3B3B] select-none">
        <span>404 · NOT FOUND · 404 · NOT FOUND · &nbsp;</span>
        <span>404 · NOT FOUND · 404 · NOT FOUND · &nbsp;</span>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <CatMark body="#F6F2EB" eyes="#0A0A0D" size={76} upsideDown eyeClass="dk-look dk-blink404" />
        <p className="mt-5 text-base font-extrabold tracking-tight">{message}</p>
        <button
          onClick={onBack}
          className="mt-5 px-6 py-2.5 bg-[#FFD63B] text-[#0A0A0D] text-xs font-black uppercase tracking-[0.14em] cursor-pointer hover:bg-[#FF3B3B] hover:text-white transition-colors"
        >
          ← {ctaLabel}
        </button>
      </div>
    </div>
  );
}

/* 2. Empty State (Library / History / Search Kosong) */
export function DexEmptyState({
  title = "Library masih kosong.",
  description = "Belum ada manga atau manhwa yang disimpan.",
  actionLabel = "Jelajahi Komik",
  onAction,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="w-full max-w-sm mx-auto flex flex-col items-center px-6 py-10 text-center text-white">
      <style>{`
        @keyframes dk-peek-up { 0%,100% { transform: translateY(10px) rotate(0deg); } 35%,65% { transform: translateY(0) rotate(-3deg); } }
        .dk-peek-up { animation: dk-peek-up 3s cubic-bezier(.36,0,.2,1) infinite; }
        @media (prefers-reduced-motion: reduce) { .dk-peek-up { animation: none; } }
      `}</style>
      <div className="w-full h-24 overflow-hidden flex items-end justify-center">
        <div className="dk-peek-up -mb-6">
          <CatMark body="#F6F2EB" eyes="#0A0A0D" size={82} tilt={6} />
        </div>
      </div>
      <div className="w-full h-px bg-white/15" />
      <h3 className="mt-5 text-base font-extrabold tracking-tight">{title}</h3>
      <p className="mt-1 text-xs text-white/55">{description}</p>
      {actionLabel && (
        <button
          onClick={onAction}
          className="mt-4 px-5 py-2 rounded-full border border-white/20 text-xs font-bold hover:border-[#FF3B3B] hover:text-[#FF3B3B] transition"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

/* 3. Reader End-of-Chapter Card with Bookmark Wink */
export function DexChapterEnd({
  chapterLabel = "Ch. 240 selesai",
  nextLabel = "Ch. 241 →",
  isBookmarked = false,
  onBookmark,
  onNext,
}: {
  chapterLabel?: string;
  nextLabel?: string;
  isBookmarked?: boolean;
  onBookmark?: () => void;
  onNext?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center text-white">
      <div
        className={[
          "w-[76px] h-[76px] rounded-[20px] flex items-center justify-center transition-all duration-200",
          isBookmarked
            ? "bg-[#FF3B3B] shadow-[0_14px_34px_rgba(255,59,59,0.34)] scale-105"
            : "bg-[#1C1C24] border border-white/10",
        ].join(" ")}
      >
        <CatMark
          body={isBookmarked ? "#110909" : "#F6F2EB"}
          eyes={isBookmarked ? "#F6F2EB" : "#0A0A0D"}
          size={46}
          wink={isBookmarked}
        />
      </div>
      <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-white/45">
        {chapterLabel}
      </p>
      <p className="mt-1 text-lg font-black tracking-tight">Lanjut baca chapter berikutnya?</p>
      <div className="mt-5 flex items-center gap-2.5">
        <button
          onClick={onBookmark}
          className={[
            "px-4 py-2 rounded-full text-xs font-bold border transition",
            isBookmarked
              ? "bg-[#FF3B3B] border-[#FF3B3B] text-white"
              : "border-white/20 text-white hover:border-white/40",
          ].join(" ")}
        >
          {isBookmarked ? "Tersimpan ✓" : "Simpan Bookmark"}
        </button>
        <button
          onClick={onNext}
          className="px-5 py-2 rounded-full bg-[#FF3B3B] text-white text-xs font-bold hover:opacity-90 transition"
        >
          {nextLabel}
        </button>
      </div>
    </div>
  );
}

/* 4. Navbar Logo with Cursor Eye-Tracking */
export function DexTrackedLogo({ size = 40 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [eye, setEye] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const strength = Math.min(1, dist / 240);
      setEye({
        x: (dx / dist) * 6 * strength,
        y: (dy / dist) * 4 * strength,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={ref} className="inline-flex items-center gap-2.5 select-none group">
      <div
        className="rounded-[28%] bg-[#FF3B3B] flex items-center justify-center shadow-[0_6px_18px_rgba(255,59,59,0.28)]"
        style={{ width: size, height: size }}
      >
        <CatMark
          body="#110909"
          eyes="#F6F2EB"
          size={Math.round(size * 0.65)}
          eyeOffset={eye}
        />
      </div>
      <span className="text-lg font-black tracking-tight text-white">
        Dex<span className="text-[#FF3B3B]">Komik</span>
      </span>
    </div>
  );
}

/* 5. Chapter Update Toast Notification */
export function DexChapterToast({
  open,
  title,
  subtitle = "Baru rilis · Bahasa Indonesia",
  onClick,
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "fixed right-5 bottom-5 z-50 flex items-center gap-3 pl-2 pr-4 py-2 rounded-2xl",
        "border border-white/15 bg-[#15151B] text-white shadow-[0_18px_48px_rgba(0,0,0,0.48)]",
        "transition-all duration-300",
        open ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0 pointer-events-none",
      ].join(" ")}
    >
      <div className="w-11 h-11 rounded-[13px] bg-[#FF3B3B] flex items-center justify-center shrink-0">
        <CatMark body="#110909" eyes="#F6F2EB" size={28} />
      </div>
      <div className="text-left leading-tight">
        <div className="text-xs font-extrabold tracking-tight">{title}</div>
        <div className="text-xs text-white/55 mt-0.5">{subtitle}</div>
      </div>
      <span className="ml-1 w-2 h-2 rounded-full bg-[#FF3B3B] shrink-0" />
    </button>
  );
}
