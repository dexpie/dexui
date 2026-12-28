"use client";

import { useState } from "react";

/* =========================================================
   1. DexAvatar — Animated Neo-Swiss User Avatar
   ========================================================= */
export type DexAvatarMood = "normal" | "wink" | "sleepy" | "cool" | "hype" | "admin";
export type DexAvatarPalette = "crimson" | "dark" | "cream" | "yellow" | "indigo" | "emerald";
export type DexAvatarStatus = "online" | "reading" | "idle" | "offline" | "none";

const AVATAR_PALETTES: Record<DexAvatarPalette, { bg: string; body: string; eye: string; accent: string }> = {
  crimson: { bg: "#FF3B3B", body: "#110909", eye: "#F6F2EB", accent: "#FFD63B" },
  dark:    { bg: "#15151B", body: "#F6F2EB", eye: "#0A0A0D", accent: "#FF3B3B" },
  cream:   { bg: "#F6F2EB", body: "#0A0A0D", eye: "#F6F2EB", accent: "#FF3B3B" },
  yellow:  { bg: "#FFD63B", body: "#0A0A0D", eye: "#FFD63B", accent: "#FF3B3B" },
  indigo:  { bg: "#5865F2", body: "#110909", eye: "#F6F2EB", accent: "#FFD63B" },
  emerald: { bg: "#10B981", body: "#0A0A0D", eye: "#F6F2EB", accent: "#FFD63B" },
};

const STATUS_COLORS: Record<Exclude<DexAvatarStatus, "none">, string> = {
  online:  "#10B981",
  reading: "#FF3B3B",
  idle:    "#FFD63B",
  offline: "#6B6A73",
};

export function DexAvatar({
  mood = "normal",
  palette = "crimson",
  size = 64,
  shape = "squircle",
  status = "none",
  animated = true,
  className = "",
}: {
  mood?: DexAvatarMood;
  palette?: DexAvatarPalette;
  size?: number;
  shape?: "squircle" | "circle";
  status?: DexAvatarStatus;
  animated?: boolean;
  className?: string;
}) {
  const p = AVATAR_PALETTES[palette];
  const radius = shape === "circle" ? "9999px" : `${Math.round(size * 0.26)}px`;
  const dotSize = Math.max(8, Math.round(size * 0.22));
  const svgSize = Math.round(size * 0.66);

  const animClass = !animated
    ? ""
    : mood === "hype"
      ? "da-hype"
      : mood === "sleepy"
        ? "da-rock"
        : mood === "cool"
          ? "da-nod"
          : "da-idle";

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <style>{`
        @keyframes da-blink { 0%,40%,46%,90%,96%,100%{transform:scaleY(1)} 43%,93%{transform:scaleY(.14)} }
        @keyframes da-idle { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-2px) rotate(-2deg)} }
        @keyframes da-hype { 0%,100%{transform:translateY(0) scale(1,1)} 25%{transform:translateY(-6px) scale(.94,1.08)} 55%{transform:translateY(0) scale(1.06,.93)} }
        @keyframes da-rock { 0%,100%{transform:rotate(-8deg)} 50%{transform:rotate(8deg)} }
        @keyframes da-nod { 0%,70%,100%{transform:rotate(0)} 80%{transform:rotate(5deg)} 90%{transform:rotate(-3deg)} }
        @keyframes da-ear { 0%,68%,78%,100%{transform:rotate(0)} 72%{transform:rotate(-12deg)} }
        .da-blink { transform-box: fill-box; transform-origin: center; animation: da-blink 3.2s ease-in-out infinite; }
        .da-idle { animation: da-idle 2.4s ease-in-out infinite; }
        .da-hype { animation: da-hype 0.9s cubic-bezier(.36,0,.2,1) infinite; }
        .da-rock { animation: da-rock 2.2s ease-in-out infinite; }
        .da-nod { animation: da-nod 2.6s ease-in-out infinite; }
        .da-ear { transform-origin: 22px -34px; animation: da-ear 3.2s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .da-blink,.da-idle,.da-hype,.da-rock,.da-nod,.da-ear { animation: none !important; }
        }
      `}</style>
      <div
        className="w-full h-full flex items-center justify-center overflow-hidden border border-black/10"
        style={{ background: p.bg, borderRadius: radius }}
      >
        <div className={animClass}>
          <svg viewBox="-65 -72 130 144" width={svgSize} height={Math.round(svgSize * 1.1)} aria-hidden="true">
            <g transform="rotate(8)">
              {/* Admin crown bar */}
              {mood === "admin" && (
                <path d="M -20 -46 L -12 -60 L 0 -50 L 12 -60 L 20 -46 Z" fill={p.accent} />
              )}
              <path d="M -29 -32 L -25 -54 L -8 -38 Z" fill={p.body} />
              <g className={animated ? "da-ear" : ""}>
                <path d="M 29 -32 L 25 -54 L 8 -38 Z" fill={p.body} />
              </g>
              <rect x="-32" y="-42" width="64" height="88" rx="18" ry="18" fill={p.body} />

              {/* Eyes / Expression */}
              {mood === "cool" ? (
                <g>
                  <rect x="-24" y="-22" width="21" height="12" rx="3" fill={p.eye} />
                  <rect x="3" y="-22" width="21" height="12" rx="3" fill={p.eye} />
                  <rect x="-4" y="-19" width="8" height="4" fill={p.eye} />
                </g>
              ) : mood === "wink" ? (
                <g>
                  <rect x="-15" y="-22" width="9" height="17" rx="4.5" fill={p.eye} />
                  <rect x="5" y="-16" width="11" height="5" rx="2.5" fill={p.eye} />
                </g>
              ) : mood === "sleepy" ? (
                <g>
                  <rect x="-16" y="-16" width="11" height="5" rx="2.5" fill={p.eye} />
                  <rect x="5" y="-16" width="11" height="5" rx="2.5" fill={p.eye} />
                </g>
              ) : (
                <g className={animated ? "da-blink" : ""}>
                  <rect x="-15" y="-22" width="9" height="17" rx="4.5" fill={p.eye} />
                  <rect x="6" y="-22" width="9" height="17" rx="4.5" fill={p.eye} />
                </g>
              )}
            </g>
          </svg>
        </div>
      </div>

      {status !== "none" && (
        <span
          className="absolute -bottom-0.5 -right-0.5 rounded-full border-2 border-[#0A0A0D]"
          style={{
            width: dotSize,
            height: dotSize,
            background: STATUS_COLORS[status],
          }}
        />
      )}
    </div>
  );
}

/* =========================================================
   2. DexBadge — Flat Neo-Swiss Status & Origin Pills
   ========================================================= */
export type DexBadgeTone = "hot" | "new" | "beta" | "origin" | "live";

const BADGE_STYLE: Record<DexBadgeTone, string> = {
  hot:    "bg-[#FF3B3B] text-[#0A0A0D]",
  new:    "bg-[#FFD63B] text-[#0A0A0D]",
  beta:   "bg-[#F6F2EB] text-[#0A0A0D]",
  origin: "bg-[#0A0A0D] text-[#F6F2EB] border border-white/25",
  live:   "bg-[#10B981] text-[#0A0A0D]",
};

export function DexBadge({
  label,
  tone = "hot",
  pulse = false,
  className = "",
}: {
  label: string;
  tone?: DexBadgeTone;
  pulse?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-black uppercase tracking-[0.12em] select-none ${BADGE_STYLE[tone]} ${className}`}
    >
      <style>{`
        @keyframes dx-dot-ping { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(.55);opacity:.45} }
        .dx-dot-ping { animation: dx-dot-ping 1.2s ease-in-out infinite; }
      `}</style>
      {pulse && <span className="w-1.5 h-1.5 rounded-full bg-current dx-dot-ping" />}
      {label}
    </span>
  );
}

/* =========================================================
   3. DexSkeletonCard — 3D Tilt Halftone Manga Cover Card
   ========================================================= */
export function DexSkeletonCard({
  loading = true,
  title = "Blue Lock",
  code = "LOCK",
  chapter = "Ch. 372",
  origin = "JP",
  volume = "VOL. 31",
  genre = "Sport",
  accent = "#FF3B3B",
  onOpen,
  className = "",
}: {
  loading?: boolean;
  title?: string;
  code?: string;
  chapter?: string;
  origin?: string;
  volume?: string;
  genre?: string;
  accent?: string;
  onOpen?: () => void;
  className?: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50, hover: false });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    setTilt({
      rx: ((50 - py) / 50) * 7,
      ry: ((px - 50) / 50) * 7,
      px,
      py,
      hover: true,
    });
  };

  return (
    <div className={`w-[196px] ${className}`} style={{ perspective: 900 }}>
      <style>{`
        @keyframes dx-sweep { from { transform: translateX(-120%); } to { transform: translateX(240%); } }
        .dx-sweep { animation: dx-sweep 1.35s cubic-bezier(.4,0,.2,1) infinite; }
        .dx-halftone-c { background-image: radial-gradient(rgba(10,10,13,.16) 1.15px, transparent 0); background-size: 6px 6px; }
        @media (prefers-reduced-motion: reduce) { .dx-sweep { animation: none !important; } }
      `}</style>

      {loading ? (
        <>
          <div className="relative h-[240px] bg-[#18181F] overflow-hidden">
            <div className="dx-sweep absolute inset-y-0 w-24 bg-white/10 -skew-x-12" />
            <div className="absolute top-3.5 left-3.5 w-8 h-5 bg-white/10" />
            <div className="absolute bottom-4 left-3.5 right-3.5 h-8 bg-white/10" />
          </div>
          <div className="pt-3.5 space-y-2">
            <div className="relative h-4 w-4/5 bg-[#18181F] overflow-hidden">
              <div className="dx-sweep absolute inset-y-0 w-16 bg-white/10 -skew-x-12" />
            </div>
            <div className="flex justify-between">
              <div className="h-3 w-14 bg-[#FF3B3B]/40" />
              <div className="h-3 w-10 bg-[#18181F]" />
            </div>
          </div>
        </>
      ) : (
        <div onClick={onOpen} className="group cursor-pointer">
          <div
            onPointerMove={onMove}
            onPointerLeave={() => setTilt({ rx: 0, ry: 0, px: 50, py: 50, hover: false })}
            className="relative h-[240px] flex flex-col justify-between p-4 overflow-hidden transition-transform duration-200 ease-out"
            style={{
              background: accent,
              color: "#0A0A0D",
              transform: tilt.hover
                ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
                : "rotateX(0deg) rotateY(0deg) translateY(0)",
            }}
          >
            <div className="absolute inset-0 dx-halftone-c opacity-70 pointer-events-none" />
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-200"
              style={{
                opacity: tilt.hover ? 1 : 0,
                background: `radial-gradient(circle at ${tilt.px}% ${tilt.py}%, rgba(255,255,255,0.22), transparent 58%)`,
              }}
            />
            <div className="relative z-10 flex items-center justify-between">
              <span className="px-1.5 py-0.5 bg-[#0A0A0D] text-[#F4F0E8] text-[10px] font-black tracking-[0.06em]">
                {origin}
              </span>
              <span className="font-mono text-[10px] font-bold opacity-70">{volume}</span>
            </div>
            <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-8" style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}>
              <div className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-60 mb-1">
                {genre}
              </div>
              <div className="text-[46px] font-black tracking-[-0.07em] leading-[0.82] -ml-0.5">
                {code}
              </div>
            </div>
            <div
              className="absolute inset-x-0 bottom-0 z-20 bg-[#0A0A0D] text-[#F4F0E8] px-4 py-2.5 flex items-center justify-between text-[11px] font-bold translate-y-full group-hover:translate-y-0 transition-transform duration-300"
              style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
            >
              <span>Baca {chapter}</span>
              <span>→</span>
            </div>
          </div>
          <div className="pt-3 flex items-baseline justify-between gap-2">
            <div className="text-[14px] font-black tracking-[-0.02em] truncate">{title}</div>
            <span className="font-mono text-[11px] font-bold text-[#FF3B3B] shrink-0">{chapter}</span>
          </div>
        </div>
      )}
    </div>
  );
}
