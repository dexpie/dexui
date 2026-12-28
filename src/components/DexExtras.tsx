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
   3. DexSkeletonCard — Borderless Swiss Manga Cover Card
   ========================================================= */
export function DexSkeletonCard({
  loading = true,
  title = "Blue Lock",
  chapter = "Ch. 372",
  origin = "JP",
  className = "",
}: {
  loading?: boolean;
  title?: string;
  chapter?: string;
  origin?: string;
  className?: string;
}) {
  return (
    <div className={`w-[200px] ${className}`}>
      <style>{`
        @keyframes dx-sweep { from { transform: translateX(-120%); } to { transform: translateX(240%); } }
        .dx-sweep { animation: dx-sweep 1.35s cubic-bezier(.4,0,.2,1) infinite; }
        @media (prefers-reduced-motion: reduce) { .dx-sweep { animation: none !important; } }
      `}</style>

      {loading ? (
        <>
          <div className="relative h-[220px] bg-[#1D1D24] overflow-hidden">
            <div className="dx-sweep absolute inset-y-0 w-24 bg-white/10 -skew-x-12" />
            <div className="absolute top-3 left-3 w-8 h-5 bg-white/10" />
          </div>
          <div className="pt-3 space-y-2">
            <div className="relative h-4 w-4/5 bg-[#1D1D24] overflow-hidden">
              <div className="dx-sweep absolute inset-y-0 w-16 bg-white/10 -skew-x-12" />
            </div>
            <div className="h-3 w-1/3 bg-[#FF3B3B]/40" />
          </div>
        </>
      ) : (
        <>
          <div className="relative h-[220px] bg-[#FF3B3B] flex flex-col justify-between p-4 overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="px-1.5 py-0.5 bg-[#0A0A0D] text-[#F6F2EB] text-[10px] font-black">
                {origin}
              </span>
              <span className="text-[10px] font-bold text-[#0A0A0D]/70 tabular-nums">
                {chapter}
              </span>
            </div>
            <span className="text-5xl font-black tracking-[-0.06em] text-[#0A0A0D] leading-[0.86]">
              LOCK
            </span>
          </div>
          <div className="pt-3 flex items-baseline justify-between gap-2">
            <div className="text-[15px] font-black tracking-[-0.02em] truncate">{title}</div>
            <span className="text-[11px] font-bold text-[#FF3B3B] shrink-0">Baru</span>
          </div>
        </>
      )}
    </div>
  );
}
