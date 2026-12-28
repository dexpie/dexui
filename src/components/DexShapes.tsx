"use client";

import { useEffect, useRef, useState } from "react";
import { DexMascot } from "./DexMascot";
import { DexAvatar } from "./DexExtras";
import type { DexCardTone } from "./DexComicKit";

const SHAPES_CSS = `
  .ds-paper { background:#F4F0E8; color:#0A0A0D; background-image:radial-gradient(rgba(10,10,13,.055) 1px,transparent 0); background-size:7px 7px; }
  .ds-carbon { background:#111116; color:#F4F0E8; box-shadow:inset 0 1px 0 rgba(255,255,255,.075),0 0 0 1px rgba(255,255,255,.08); }
  .ds-halftone { background-image:radial-gradient(rgba(10,10,13,.15) 1.15px,transparent 0); background-size:6px 6px; }
  @keyframes ds-dot { 0%,80%,100%{transform:translateY(0) scale(.8);opacity:.35} 40%{transform:translateY(-6px) scale(1.1);opacity:1} }
  @keyframes ds-roll { from{transform:translateY(110%);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes ds-stamp { 0%{opacity:0;transform:scale(2) rotate(-26deg)} 60%{opacity:1;transform:scale(.92) rotate(-7deg)} 100%{opacity:1;transform:scale(1) rotate(-10deg)} }
  @keyframes ds-pop { 0%{transform:scale(.82);opacity:0} 65%{transform:scale(1.06);opacity:1} 100%{transform:scale(1);opacity:1} }
  @keyframes ds-pulse-ring { 0%{transform:scale(.9);opacity:.7} 100%{transform:scale(1.42);opacity:0} }
  .ds-dot { animation:ds-dot 1.15s cubic-bezier(.34,1.56,.64,1) infinite; }
  .ds-roll { animation:ds-roll .28s cubic-bezier(.22,1,.36,1) both; }
  .ds-stamp { animation:ds-stamp .38s cubic-bezier(.34,1.56,.64,1) both; }
  .ds-pop { animation:ds-pop .34s cubic-bezier(.34,1.56,.64,1) both; }
  .ds-pulse-ring { animation:ds-pulse-ring .65s cubic-bezier(.22,1,.36,1) forwards; }
  .ds-tactile { transition:transform .16s cubic-bezier(.22,1,.36,1), background-color .2s, color .2s; }
  .ds-tactile:active { transform:scale(.95); }
  @media (prefers-reduced-motion:reduce) { .ds-dot,.ds-roll,.ds-stamp,.ds-pop,.ds-pulse-ring { animation:none!important; } }
`;

/* =========================================================
   1. DexSpeechBubble — Organic Comic Balloon + Typing Dots
   ========================================================= */
export type DexBubbleVariant = "dialogue" | "typing" | "shout";

const DEFAULT_LINES = [
  "Panel terakhir chapter ini gila sih, wajib baca ulang!",
  "Jangan lupa bookmark biar nggak lupa lanjut besok.",
  "Ada update Blue Lock baru, langsung gas!",
];

export function DexSpeechBubble({
  lines = DEFAULT_LINES,
  variant = "dialogue",
  author = "DexBot",
  tone = "cream",
  className = "",
}: {
  lines?: string[];
  variant?: DexBubbleVariant;
  author?: string;
  tone?: DexCardTone;
  className?: string;
}) {
  const [idx, setIdx] = useState(0);
  const isCream = tone === "cream";
  const fillBg = variant === "shout" ? "#FFD63B" : isCream ? "#F4F0E8" : "#15151C";
  const fg = variant === "shout" ? "#0A0A0D" : isCream ? "#0A0A0D" : "#F4F0E8";

  return (
    <div className={`inline-flex items-end gap-3.5 max-w-[440px] ${className}`}>
      <style>{SHAPES_CSS}</style>
      <div className="shrink-0 mb-1">
        <DexAvatar
          mood={variant === "shout" ? "hype" : variant === "typing" ? "cool" : "wink"}
          palette={variant === "shout" ? "yellow" : "crimson"}
          size={46}
          shape="circle"
        />
      </div>

      <button
        onClick={() => variant === "dialogue" && setIdx((i) => (i + 1) % lines.length)}
        className={`relative text-left ds-tactile ${variant === "dialogue" ? "cursor-pointer" : "cursor-default"}`}
        aria-label={variant === "dialogue" ? "Ganti dialog" : undefined}
      >
        <div
          className={`relative px-6 ${
            variant === "typing"
              ? "py-4 rounded-full"
              : variant === "shout"
                ? "py-4 rounded-[9999px] border-2 border-[#0A0A0D]"
                : "py-4 rounded-[30px]"
          } ${variant !== "shout" ? (isCream ? "ds-paper" : "ds-carbon") : ""}`}
          style={variant === "shout" ? { background: fillBg, color: fg } : { color: fg }}
        >
          {/* Curved comic balloon tail pointing bottom-left */}
          <svg
            viewBox="0 0 28 24"
            width="24"
            height="20"
            aria-hidden="true"
            className="absolute -left-2.5 bottom-2 pointer-events-none"
          >
            <path
              d="M 26 2 C 18 12, 10 18, 2 22 C 12 22, 22 18, 27 12 Z"
              fill={fillBg}
              stroke={variant === "shout" ? "#0A0A0D" : "none"}
              strokeWidth={variant === "shout" ? "2" : "0"}
            />
          </svg>

          {variant === "typing" ? (
            <div className="flex items-center gap-2 px-1">
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="w-2.5 h-2.5 rounded-full bg-[#FF3B3B] ds-dot"
                  style={{ animationDelay: `${d * 0.16}s` }}
                />
              ))}
            </div>
          ) : variant === "shout" ? (
            <div className="flex items-center gap-2.5 ds-pop">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF3B3B]" />
              <span className="text-[15px] font-black tracking-[-0.02em] uppercase">
                Chapter baru rilis!
              </span>
            </div>
          ) : (
            <div className="max-w-[300px]">
              <div className="text-[10px] font-bold opacity-50 mb-1 tracking-[0.04em]">
                {author} · {idx + 1}/{lines.length}
              </div>
              <p key={idx} className="text-[13.5px] font-semibold leading-relaxed ds-pop">
                {lines[idx]}
              </p>
            </div>
          )}
        </div>
      </button>
    </div>
  );
}

/* =========================================================
   2. DexStreakDial — Circular Radial Reading Streak Gauge
   ========================================================= */
export function DexStreakDial({
  initialDays = 14,
  goal = 30,
  tone = "cream",
  className = "",
}: {
  initialDays?: number;
  goal?: number;
  tone?: DexCardTone;
  className?: string;
}) {
  const [days, setDays] = useState(initialDays);
  const [burst, setBurst] = useState(0);
  const isCream = tone === "cream";
  const pct = Math.min(1, days / goal);
  const R = 86;
  const C = 2 * Math.PI * R;
  const offset = C * (1 - pct);
  const angle = -90 + pct * 360;
  const rad = (angle * Math.PI) / 180;
  const knobX = 120 + Math.cos(rad) * R;
  const knobY = 120 + Math.sin(rad) * R;

  const bump = () => {
    setDays((d) => (d >= goal ? 1 : d + 1));
    setBurst((b) => b + 1);
  };

  return (
    <div className={`inline-flex flex-col items-center gap-4 ${className}`}>
      <style>{SHAPES_CSS}</style>
      <div
        className={`relative w-[240px] h-[240px] rounded-full flex items-center justify-center ${
          isCream ? "ds-paper" : "ds-carbon"
        }`}
      >
        {burst > 0 && (
          <span
            key={burst}
            className="absolute inset-0 rounded-full border-2 border-[#FF3B3B] pointer-events-none ds-pulse-ring"
          />
        )}

        <svg viewBox="0 0 240 240" width="240" height="240" className="absolute inset-0">
          {/* 36 precision radial ticks */}
          {Array.from({ length: 36 }).map((_, i) => {
            const a = ((i * 10 - 90) * Math.PI) / 180;
            const r1 = 100;
            const r2 = i % 3 === 0 ? 108 : 104;
            return (
              <line
                key={i}
                x1={120 + Math.cos(a) * r1}
                y1={120 + Math.sin(a) * r1}
                x2={120 + Math.cos(a) * r2}
                y2={120 + Math.sin(a) * r2}
                stroke={isCream ? "rgba(10,10,13,0.22)" : "rgba(244,240,232,0.22)"}
                strokeWidth={i % 3 === 0 ? "2" : "1"}
              />
            );
          })}

          {/* Track circle */}
          <circle
            cx="120"
            cy="120"
            r={R}
            fill="none"
            stroke={isCream ? "rgba(10,10,13,0.1)" : "rgba(244,240,232,0.1)"}
            strokeWidth="12"
          />

          {/* Animated spring progress arc */}
          <circle
            cx="120"
            cy="120"
            r={R}
            fill="none"
            stroke={days >= goal ? "#FFD63B" : "#FF3B3B"}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={offset}
            transform="rotate(-90 120 120)"
            style={{ transition: "stroke-dashoffset 0.55s cubic-bezier(0.22,1,0.36,1), stroke 0.25s" }}
          />
        </svg>

        {/* Orbiting tiny mascot dot riding arc tip */}
        <div
          className="absolute w-8 h-8 rounded-full bg-[#0A0A0D] grid place-items-center pointer-events-none"
          style={{
            left: knobX - 16,
            top: knobY - 16,
            transition: "left 0.55s cubic-bezier(0.22,1,0.36,1), top 0.55s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <DexMascot
            bare
            size={18}
            colorway={days >= goal ? "yellow" : "cream"}
            expression={days >= goal ? "wink" : "normal"}
          />
        </div>

        {/* Center counter */}
        <div className="relative z-10 text-center">
          <div className="overflow-hidden h-[56px] flex items-center justify-center">
            <span key={days} className="text-[52px] font-black tracking-[-0.06em] leading-none tabular-nums ds-roll">
              {days}
            </span>
          </div>
          <div className="text-[11px] font-bold opacity-55 tracking-[0.14em] uppercase -mt-0.5">
            / {goal} hari
          </div>
        </div>
      </div>

      <button
        onClick={bump}
        className="px-6 py-2.5 rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-[13px] font-bold cursor-pointer ds-tactile hover:opacity-90"
      >
        {days >= goal ? "Ulang streak" : "+1 Hari baca"}
      </button>
    </div>
  );
}

/* =========================================================
   3. DexChapterPills — Sliding Capsule Chapter Switcher
   ========================================================= */
export function DexChapterPills({
  chapters = ["368", "369", "370", "371", "372"],
  latest = "372",
  tone = "cream",
  onChange,
  className = "",
}: {
  chapters?: string[];
  latest?: string;
  tone?: DexCardTone;
  onChange?: (chapter: string) => void;
  className?: string;
}) {
  const [activeIdx, setActiveIdx] = useState(chapters.length - 1);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 58 });
  const isCream = tone === "cream";

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const btn = track.querySelectorAll<HTMLButtonElement>("[data-ch-btn]")[activeIdx];
    if (!btn) return;
    setPill({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [activeIdx, chapters]);

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(chapters.length - 1, next));
    setActiveIdx(clamped);
    onChange?.(chapters[clamped]);
  };

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <style>{SHAPES_CSS}</style>
      <button
        onClick={() => go(activeIdx - 1)}
        disabled={activeIdx === 0}
        aria-label="Chapter sebelumnya"
        className={`w-10 h-10 rounded-full grid place-items-center text-sm font-black cursor-pointer ds-tactile disabled:opacity-30 ${
          isCream ? "ds-paper hover:bg-[#FF3B3B] hover:text-[#F4F0E8]" : "ds-carbon hover:bg-[#FF3B3B]"
        }`}
      >
        ←
      </button>

      <div
        ref={trackRef}
        className={`relative inline-flex items-center p-1.5 rounded-full ${
          isCream ? "ds-paper" : "ds-carbon"
        }`}
      >
        <span
          className="absolute top-1.5 bottom-1.5 rounded-full pointer-events-none"
          style={{
            left: pill.left,
            width: pill.width,
            background: isCream ? "#0A0A0D" : "#FF3B3B",
            transition: "left 0.34s cubic-bezier(0.22,1,0.36,1), width 0.34s cubic-bezier(0.22,1,0.36,1)",
          }}
        />
        {chapters.map((ch, idx) => {
          const active = idx === activeIdx;
          const isNew = ch === latest;
          return (
            <button
              key={ch}
              data-ch-btn
              onClick={() => go(idx)}
              className="relative z-10 px-4 py-2 rounded-full text-[13px] font-black tabular-nums cursor-pointer transition-colors duration-200"
              style={{ color: active ? "#F4F0E8" : isCream ? "#0A0A0D" : "#F4F0E8" }}
            >
              {isNew && (
                <span className="absolute top-1 right-1.5 w-1.5 h-1.5 rounded-full bg-[#FFD63B]" />
              )}
              {ch}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => go(activeIdx + 1)}
        disabled={activeIdx === chapters.length - 1}
        aria-label="Chapter berikutnya"
        className={`w-10 h-10 rounded-full grid place-items-center text-sm font-black cursor-pointer ds-tactile disabled:opacity-30 ${
          isCream ? "ds-paper hover:bg-[#FF3B3B] hover:text-[#F4F0E8]" : "ds-carbon hover:bg-[#FF3B3B]"
        }`}
      >
        →
      </button>
    </div>
  );
}

/* =========================================================
   4. DexMoodFab — Circular Radial Arc Quick-Action Menu
   ========================================================= */
export interface DexFabAction {
  key: string;
  label: string;
  icon: string;
  bg: string;
}

const DEFAULT_FAB: DexFabAction[] = [
  { key: "bookmark", label: "Simpan", icon: "★", bg: "#FFD63B" },
  { key: "comment",  label: "Komentar", icon: "●", bg: "#F4F0E8" },
  { key: "share",    label: "Bagikan", icon: "↗", bg: "#F4F0E8" },
  { key: "top",      label: "Ke atas", icon: "↑", bg: "#0A0A0D" },
];

export function DexMoodFab({
  actions = DEFAULT_FAB,
  onAction,
  className = "",
}: {
  actions?: DexFabAction[];
  onAction?: (key: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`relative w-14 h-14 ${className}`}>
      <style>{SHAPES_CSS}</style>
      {actions.map((act, i) => {
        // Fan out cleanly across a 100deg quarter-arc above & left
        const angleDeg = 180 + (i / (actions.length - 1)) * 90;
        const rad = (angleDeg * Math.PI) / 180;
        const dist = open ? 124 : 0;
        const tx = Math.cos(rad) * dist;
        const ty = Math.sin(rad) * dist;
        const isDark = act.bg === "#0A0A0D";
        return (
          <button
            key={act.key}
            onClick={() => {
              onAction?.(act.key);
              setOpen(false);
            }}
            aria-label={act.label}
            className={`absolute inset-0 m-auto w-12 h-12 rounded-full grid place-items-center text-base font-black cursor-pointer group hover:z-30 ${
              isDark ? "border border-white/25" : "border border-black/10"
            }`}
            style={{
              background: act.bg,
              color: isDark ? "#F4F0E8" : "#0A0A0D",
              transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${open ? 1 : 0.4})`,
              opacity: open ? 1 : 0,
              pointerEvents: open ? "auto" : "none",
              transition: `transform 0.38s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.045}s, opacity 0.22s ease ${i * 0.04}s`,
            }}
          >
            <span>{act.icon}</span>
            <span className="absolute right-14 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-[#0A0A0D] text-[#F4F0E8] border border-white/15 text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {act.label}
            </span>
          </button>
        );
      })}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Tutup menu cepat" : "Buka menu cepat"}
        className="relative z-10 w-14 h-14 rounded-full bg-[#FF3B3B] text-[#F4F0E8] grid place-items-center text-2xl font-bold cursor-pointer ds-tactile"
        style={{
          transform: open ? "rotate(45deg)" : "rotate(0deg)",
          transition: "transform 0.32s cubic-bezier(0.34,1.56,0.64,1), background-color 0.2s",
        }}
      >
        +
      </button>
    </div>
  );
}

/* =========================================================
   5. DexBookmarkStamp — Arched Reading Pass & Ink Stamp
   ========================================================= */
export function DexBookmarkStamp({
  title = "Blue Lock",
  chapter = "Ch. 372",
  date = "28 DES 2026",
  tone = "cream",
  className = "",
}: {
  title?: string;
  chapter?: string;
  date?: string;
  tone?: DexCardTone;
  className?: string;
}) {
  const [stamped, setStamped] = useState(false);
  const isCream = tone === "cream";

  return (
    <div
      className={`relative w-[240px] rounded-t-full rounded-b-[32px] overflow-hidden ${
        isCream ? "ds-paper" : "ds-carbon"
      } ${className}`}
    >
      <style>{SHAPES_CSS}</style>

      {/* Arched halftone crown */}
      <div className="relative h-[132px] bg-[#FF3B3B] flex flex-col items-center justify-end pb-5 overflow-hidden">
        <div className="absolute inset-0 ds-halftone opacity-65 pointer-events-none" />
        <div className="relative z-10 transition-transform duration-300" style={{ transform: stamped ? "scale(1.1) translateY(-4px)" : "scale(1)" }}>
          <DexMascot
            bare
            size={60}
            colorway="crimson"
            expression={stamped ? "wink" : "normal"}
          />
        </div>
      </div>

      {/* Arch body */}
      <div className="relative px-6 pt-6 pb-6 text-center">
        <div className="text-[10px] font-bold tracking-[0.16em] uppercase opacity-45 font-mono">
          {date}
        </div>
        <h3 className="mt-1.5 text-[22px] font-black tracking-[-0.03em] leading-tight">
          {title}
        </h3>
        <div className="mt-1 text-xs font-bold text-[#FF3B3B] tabular-nums">{chapter}</div>

        {/* Circular ink stamp bridging arch & paper seal line */}
        {stamped && (
          <div
            className="pointer-events-none absolute right-3 -top-8 w-[64px] h-[64px] rounded-full border-[3px] border-[#FF3B3B] text-[#FF3B3B] flex flex-col items-center justify-center ds-stamp z-20"
            style={{ background: "rgba(244,240,232,0.92)" }}
          >
            <span className="font-mono text-[9px] font-black tracking-[0.14em] leading-none">
              DIBACA
            </span>
            <span className="text-[11px] font-black leading-none mt-0.5">✓</span>
          </div>
        )}

        <button
          onClick={() => setStamped((s) => !s)}
          className="mt-5 w-full py-2.5 rounded-full text-[12px] font-bold cursor-pointer ds-tactile"
          style={
            stamped
              ? { background: "#0A0A0D", color: "#FFD63B" }
              : { background: "#0A0A0D", color: "#F4F0E8" }
          }
        >
          {stamped ? "Hapus cap" : "Cap sudah dibaca"}
        </button>
      </div>
    </div>
  );
}
