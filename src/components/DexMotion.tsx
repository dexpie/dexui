"use client";

import { useEffect, useMemo, useState } from "react";
import { DexMascot } from "./DexMascot";

/* 1. Flat Swiss Typographic Tile Grid */
const GRID_PAL_A = ["rcbcbgr", "crbbgcr", "bgcbcrb"];
const GRID_PAL_B = ["cbgrcrb", "grbbcrg", "rcbgrcb"];
const TILE_CLASSES: Record<string, string> = {
  r: "bg-[#FF3B3B] text-[#0A0A0D]",
  c: "bg-[#F6F2EB] text-[#0A0A0D]",
  b: "bg-[#0A0A0D] text-[#F6F2EB]",
  g: "bg-[#B8B2AA] text-[#0A0A0D]",
};

export function DexKineticGrid({
  rows = ["DEXKOM ", "WEB#ID ", "MANHWA "],
  mascotAt = [1, 3] as [number, number],
  shuffleIntervalMs = 0,
  className = "h-[280px]",
}: {
  rows?: string[];
  mascotAt?: [number, number];
  shuffleIntervalMs?: number;
  className?: string;
}) {
  const [swap, setSwap] = useState(false);

  useEffect(() => {
    if (!shuffleIntervalMs) return;
    const t = setInterval(() => setSwap((s) => !s), shuffleIntervalMs);
    return () => clearInterval(t);
  }, [shuffleIntervalMs]);

  const pal = swap ? GRID_PAL_B : GRID_PAL_A;

  return (
    <div className={`grid grid-cols-7 grid-rows-3 bg-[#F6F2EB] w-full ${className}`}>
      {rows.flatMap((row, r) =>
        row.split("").map((ch, c) => {
          if (r === mascotAt[0] && c === mascotAt[1]) {
            return (
              <div key={`${r}-${c}`} className="bg-[#0A0A0D] border border-[#0A0A0D] grid place-items-center">
                <DexMascot bare colorway="dark" size={44} />
              </div>
            );
          }
          const code = pal[r % pal.length][c % 7];
          return (
            <div
              key={`${r}-${c}`}
              className={`border border-[#0A0A0D]/15 grid place-items-center text-2xl sm:text-5xl font-black tracking-tight ${TILE_CLASSES[code]}`}
            >
              {ch === "#" ? "" : ch.trim()}
            </div>
          );
        })
      )}
    </div>
  );
}

/* 2. Edge-Bleed Dual Marquee with Hard Invert */
export function DexMarquee({
  text = "DEXKOMIK.WEB.ID",
  inverted = false,
  speed = "normal",
  showMascot = true,
  className = "h-[280px]",
}: {
  text?: string;
  inverted?: boolean;
  speed?: "normal" | "fast";
  showMascot?: boolean;
  className?: string;
}) {
  const bg = inverted ? "#FF3B3B" : "#0A0A0D";
  const fg = inverted ? "#1B0606" : "#FF3B3B";
  const dur = speed === "fast" ? "2s" : "4.2s";

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center w-full ${className}`}
      style={{ background: bg }}
    >
      <style>{`
        @keyframes dx-mq-l { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes dx-mq-r { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @media (prefers-reduced-motion: reduce) { .dx-mq { animation: none !important; } }
      `}</style>
      <div
        className="dx-mq absolute top-2 left-0 flex whitespace-nowrap text-5xl sm:text-7xl font-black tracking-tighter leading-none"
        style={{ color: fg, animation: `dx-mq-l ${dur} linear infinite` }}
      >
        <span>{text}&nbsp;&nbsp;{text}&nbsp;&nbsp;</span>
        <span>{text}&nbsp;&nbsp;{text}&nbsp;&nbsp;</span>
      </div>
      <div
        className="dx-mq absolute bottom-2 left-0 flex whitespace-nowrap text-5xl sm:text-7xl font-black tracking-tighter leading-none"
        style={{ color: fg, animation: `dx-mq-r ${dur} linear infinite` }}
      >
        <span>{text}&nbsp;&nbsp;{text}&nbsp;&nbsp;</span>
        <span>{text}&nbsp;&nbsp;{text}&nbsp;&nbsp;</span>
      </div>
      {showMascot && (
        <div className="z-10">
          <DexMascot bare colorway={inverted ? "dark" : "cream"} size={60} />
        </div>
      )}
    </div>
  );
}

/* 3. Vertical Masked Feature Scroll Wheel */
export function DexFeatureWheel({
  items = ["Explore", "Updates", "Fast Reader", "Library", "Web Novel"],
  className = "h-[280px]",
}: {
  items?: string[];
  className?: string;
}) {
  return (
    <div className={`relative bg-[#FF3B3B] overflow-hidden w-full ${className}`}>
      <style>{`
        @keyframes dx-wheel { from { transform: translateY(0); } to { transform: translateY(-220px); } }
        @media (prefers-reduced-motion: reduce) { .dx-wheel { animation: none !important; } }
      `}</style>
      <div
        className="absolute inset-0"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000 22%, #000 37%, transparent 43%, transparent 57%, #000 63%, #000 78%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000 22%, #000 37%, transparent 43%, transparent 57%, #000 63%, #000 78%, transparent 100%)",
        }}
      >
        <div className="dx-wheel flex flex-col items-center" style={{ animation: "dx-wheel 2.2s linear infinite" }}>
          {[...items, ...items].map((label, i) => (
            <div key={i} className="h-11 flex items-center text-3xl font-semibold tracking-tight text-white">
              {label}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <svg viewBox="-65 -72 130 144" width="50" height="55" aria-hidden="true">
          <g transform="rotate(8)">
            <path d="M -29 -32 L -25 -54 L -8 -38 Z" fill="#FFFFFF" />
            <path d="M 29 -32 L 25 -54 L 8 -38 Z" fill="#FFFFFF" />
            <rect x="-32" y="-42" width="64" height="88" rx="18" ry="18" fill="#FFFFFF" />
            <rect x="-15" y="-22" width="9" height="17" rx="4.5" fill="#FF3B3B" />
            <rect x="6" y="-22" width="9" height="17" rx="4.5" fill="#FF3B3B" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/* 4. Parallel Sine Wave Contour Field */
export function DexWaveField({
  variant = "red",
  showMascot = true,
  className = "h-[280px]",
}: {
  variant?: "red" | "black" | "cream";
  showMascot?: boolean;
  className?: string;
}) {
  const bg = variant === "black" ? "#0A0A0D" : variant === "cream" ? "#F6F2EB" : "#FF3B3B";
  const stroke =
    variant === "cream"
      ? "rgba(10,10,13,0.45)"
      : variant === "black"
        ? "rgba(255,59,59,0.58)"
        : "rgba(246,242,235,0.68)";

  const lines = useMemo(() => {
    const out: { pts: string; op: number; w: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const pts: string[] = [];
      for (let x = 0; x <= 1400; x += 24) {
        const y = 160 + Math.sin((x / 200) * Math.PI * 2) * 58 + (i * 9 - 50);
        pts.push(`${x},${y.toFixed(1)}`);
      }
      out.push({ pts: pts.join(" "), op: 1, w: 1.6 });
    }
    return out;
  }, []);

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center w-full ${className}`}
      style={{ background: bg }}
    >
      <style>{`
        @keyframes dx-wave { from { transform: translateX(0); } to { transform: translateX(-200px); } }
        @media (prefers-reduced-motion: reduce) { .dx-wave { animation: none !important; } }
      `}</style>
      <svg
        className="dx-wave absolute inset-y-0 left-0 h-full w-[140%]"
        viewBox="0 0 1400 320"
        preserveAspectRatio="none"
        style={{ animation: "dx-wave 2.6s linear infinite" }}
        aria-hidden="true"
      >
        {lines.map((l, i) => (
          <polyline key={i} fill="none" stroke={stroke} strokeOpacity={l.op} strokeWidth={l.w} points={l.pts} />
        ))}
      </svg>
      {showMascot && (
        <div className="z-10">
          <svg viewBox="-65 -72 130 144" width="58" height="64" aria-hidden="true">
            <g transform="rotate(8)">
              <path d="M -29 -32 L -25 -54 L -8 -38 Z" fill={variant === "black" ? "#F6F2EB" : "#0A0A0D"} />
              <path d="M 29 -32 L 25 -54 L 8 -38 Z" fill={variant === "black" ? "#F6F2EB" : "#0A0A0D"} />
              <rect x="-32" y="-42" width="64" height="88" rx="18" ry="18" fill={variant === "black" ? "#F6F2EB" : "#0A0A0D"} />
              <rect x="-15" y="-22" width="9" height="17" rx="4.5" fill={variant === "cream" ? "#F6F2EB" : "#FF3B3B"} />
              <rect x="6" y="-22" width="9" height="17" rx="4.5" fill={variant === "cream" ? "#F6F2EB" : "#FF3B3B"} />
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}
