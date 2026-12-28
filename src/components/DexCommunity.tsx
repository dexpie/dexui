"use client";

import { useState } from "react";
import { DexMascot } from "./DexMascot";
import type { DexCardTone } from "./DexComicKit";

/* =========================================================
   1. DexReactionBar — Tactile Flat Neo-Swiss Reactions
   ========================================================= */
export type DexReactionKey = "hype" | "love" | "wow" | "sleepy" | "cool";

export interface DexReactionItem {
  key: DexReactionKey;
  label: string;
  count: number;
  active?: boolean;
}

const DEFAULT_REACTIONS: DexReactionItem[] = [
  { key: "hype",   label: "Peak",    count: 42 },
  { key: "love",   label: "Suka",    count: 28 },
  { key: "wow",    label: "Kaget",   count: 15 },
  { key: "sleepy", label: "Ngantuk", count: 3 },
  { key: "cool",   label: "Keren",   count: 19 },
];

function MiniMoodIcon({ kind, body, eyes }: { kind: DexReactionKey; body: string; eyes: string }) {
  return (
    <svg viewBox="-65 -72 130 144" width="20" height="22" aria-hidden="true">
      <g transform="rotate(8)">
        <path d="M -29 -32 L -25 -54 L -8 -38 Z" fill={body} />
        <path d="M 29 -32 L 25 -54 L 8 -38 Z" fill={body} />
        <rect x="-32" y="-42" width="64" height="88" rx="18" ry="18" fill={body} />
        {kind === "cool" ? (
          <g>
            <rect x="-24" y="-22" width="21" height="12" rx="3" fill={eyes} />
            <rect x="3" y="-22" width="21" height="12" rx="3" fill={eyes} />
            <rect x="-4" y="-19" width="8" height="4" fill={eyes} />
          </g>
        ) : kind === "sleepy" ? (
          <g>
            <rect x="-16" y="-16" width="11" height="5" rx="2.5" fill={eyes} />
            <rect x="5" y="-16" width="11" height="5" rx="2.5" fill={eyes} />
          </g>
        ) : kind === "wow" ? (
          <g>
            <circle cx="-11" cy="-14" r="6" fill={eyes} />
            <circle cx="11" cy="-14" r="6" fill={eyes} />
          </g>
        ) : kind === "love" ? (
          <g>
            <rect x="-15" y="-22" width="9" height="17" rx="4.5" fill={eyes} />
            <rect x="5" y="-16" width="11" height="5" rx="2.5" fill={eyes} />
          </g>
        ) : (
          <g>
            <rect x="-15" y="-24" width="9" height="20" rx="4.5" fill={eyes} />
            <rect x="6" y="-24" width="9" height="20" rx="4.5" fill={eyes} />
          </g>
        )}
      </g>
    </svg>
  );
}

export function DexReactionBar({
  initial = DEFAULT_REACTIONS,
  tone = "cream",
  onReact,
  className = "",
}: {
  initial?: DexReactionItem[];
  tone?: DexCardTone;
  onReact?: (key: DexReactionKey, active: boolean) => void;
  className?: string;
}) {
  const [items, setItems] = useState(initial);
  const isCream = tone === "cream";

  const toggle = (key: DexReactionKey) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.key !== key) return it;
        const nextActive = !it.active;
        onReact?.(key, nextActive);
        return { ...it, active: nextActive, count: it.count + (nextActive ? 1 : -1) };
      })
    );
  };

  return (
    <div className={`inline-flex flex-wrap gap-1.5 ${className}`}>
      {items.map((it) => {
        const activeBg = it.key === "hype" || it.key === "love" ? "#FF3B3B" : "#FFD63B";
        const bg = it.active ? activeBg : isCream ? "#F6F2EB" : "#15151B";
        const fg = it.active ? "#0A0A0D" : isCream ? "#0A0A0D" : "#F6F2EB";
        return (
          <button
            key={it.key}
            onClick={() => toggle(it.key)}
            className="flex items-center gap-2 px-3.5 py-2 transition-transform active:scale-95 cursor-pointer"
            style={{ background: bg, color: fg }}
          >
            <MiniMoodIcon
              kind={it.key}
              body={fg}
              eyes={bg}
            />
            <span className="text-[12px] font-bold tracking-[-0.01em]">{it.label}</span>
            <span className="text-[12px] font-black tabular-nums opacity-65">{it.count}</span>
          </button>
        );
      })}
    </div>
  );
}

/* =========================================================
   2. DexRating — Open Editorial 5-Mascot Rating
   ========================================================= */
const VERDICTS = ["Pilih", "Skip", "Meh", "Oke", "Bagus", "Peak!"];

export function DexRating({
  value,
  tone = "cream",
  onChange,
  className = "",
}: {
  value?: number;
  tone?: DexCardTone;
  onChange?: (score: number) => void;
  className?: string;
}) {
  const [inner, setInner] = useState(value ?? 4);
  const [hover, setHover] = useState(0);
  const current = value ?? inner;
  const shown = hover || current;
  const isCream = tone === "cream";

  const pick = (n: number) => {
    setInner(n);
    onChange?.(n);
  };

  return (
    <div
      onMouseLeave={() => setHover(0)}
      className={`inline-flex items-center gap-6 px-6 py-5 border-t-[3px] ${
        isCream
          ? "bg-[#F6F2EB] text-[#0A0A0D] border-[#0A0A0D]"
          : "bg-[#111116] text-[#F6F2EB] border-[#FF3B3B]"
      } ${className}`}
    >
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((n) => {
          const lit = n <= shown;
          return (
            <button
              key={n}
              onMouseEnter={() => setHover(n)}
              onClick={() => pick(n)}
              aria-label={`Beri nilai ${n} dari 5`}
              className="cursor-pointer transition-transform duration-150"
              style={{ transform: lit ? "translateY(-3px) scale(1.06)" : "scale(0.92)", opacity: lit ? 1 : 0.35 }}
            >
              <DexMascot
                bare
                size={34}
                expression={n === 5 && lit ? "wink" : lit ? "normal" : "sleepy"}
                colorway={lit ? (shown === 5 ? "yellow" : "crimson") : isCream ? "cream" : "dark"}
                tilt={lit ? 8 : -4}
              />
            </button>
          );
        })}
      </div>
      <div className="text-right min-w-[68px]">
        <div className="text-2xl font-black tracking-[-0.04em] leading-none tabular-nums">
          {shown}<span className="text-xs font-bold opacity-40">/5</span>
        </div>
        <div className="mt-1 text-xs font-bold text-[#FF3B3B]">
          {VERDICTS[shown]}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   3. DexNotificationBell — Clean Editorial Update Sheet
   ========================================================= */
export interface DexNotifItem {
  id: string;
  title: string;
  time: string;
  unread?: boolean;
}

const DEFAULT_NOTIFS: DexNotifItem[] = [
  { id: "1", title: "Blue Lock · Ch. 372 rilis", time: "2m", unread: true },
  { id: "2", title: "Wind Breaker · Ch. 240 rilis", time: "18m", unread: true },
  { id: "3", title: "DexKomik Wrapped 2026 siap", time: "1j", unread: false },
];

export function DexNotificationBell({
  initial = DEFAULT_NOTIFS,
  tone = "cream",
  className = "",
}: {
  initial?: DexNotifItem[];
  tone?: DexCardTone;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(initial);
  const unreadCount = items.filter((i) => i.unread).length;
  const isCream = tone === "cream";
  const surface = isCream ? "bg-[#F6F2EB] text-[#0A0A0D]" : "bg-[#111116] text-[#F6F2EB]";
  const topRule = isCream ? "border-[#0A0A0D]" : "border-[#FF3B3B]";
  const rowRule = isCream ? "border-[#0A0A0D]/15" : "border-white/15";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";

  const markAll = () => setItems((prev) => prev.map((i) => ({ ...i, unread: false })));

  return (
    <div className={`relative inline-block ${className}`}>
      <style>{`
        @keyframes dx-bell { 0%,100%{transform:rotate(0)} 20%{transform:rotate(-14deg)} 40%{transform:rotate(12deg)} 60%{transform:rotate(-8deg)} 80%{transform:rotate(4deg)} }
        .dx-bell-btn:hover .dx-bell-ico { animation: dx-bell 0.55s ease-in-out; }
      `}</style>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`dx-bell-btn relative w-11 h-11 grid place-items-center cursor-pointer transition-colors ${
          isCream ? "bg-[#F6F2EB] text-[#0A0A0D] hover:bg-[#FFD63B]" : "bg-[#15151B] text-[#F6F2EB] hover:bg-[#FF3B3B]"
        }`}
        aria-label="Notifikasi"
      >
        <svg className="dx-bell-ico" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 bg-[#FF3B3B] text-[#F6F2EB] text-[10px] font-black tabular-nums grid place-items-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className={`absolute right-0 mt-2.5 w-[310px] ${surface} border-t-[3px] ${topRule} z-30`}>
          <div className="flex items-baseline justify-between px-5 pt-4 pb-3">
            <span className="text-[18px] font-black tracking-[-0.03em]">Pembaruan</span>
            <button onClick={markAll} className={`text-[11px] font-semibold underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B] ${muted}`}>
              {unreadCount > 0 ? "Tandai dibaca" : "Reset"}
            </button>
          </div>
          {unreadCount === 0 ? (
            <div className={`border-t ${rowRule} py-7 flex flex-col items-center gap-2`}>
              <DexMascot bare colorway={isCream ? "cream" : "dark"} expression="wink" size={34} />
              <span className={`text-xs font-medium ${muted}`}>Semua sudah dibaca</span>
            </div>
          ) : (
            <div className={`border-t ${rowRule}`}>
              {items.map((it) => (
                <div key={it.id} className={`px-5 py-3.5 flex items-start justify-between gap-3 border-b ${rowRule}`}>
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${it.unread ? "bg-[#FF3B3B]" : isCream ? "bg-[#0A0A0D]/15" : "bg-white/20"}`} />
                    <span className={`text-[13px] leading-snug ${it.unread ? "font-bold" : "font-medium opacity-70"}`}>{it.title}</span>
                  </div>
                  <span className={`text-[11px] tabular-nums shrink-0 ${muted}`}>{it.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   4. DexCookieBanner — Flat Cream Sheet w/ Peeking Mascot
   No mono header bar slop.
   ========================================================= */
export function DexCookieBanner({
  open = true,
  tone = "cream",
  onAccept,
  onDecline,
  className = "",
}: {
  open?: boolean;
  tone?: DexCardTone;
  onAccept?: () => void;
  onDecline?: () => void;
  className?: string;
}) {
  if (!open) return null;
  const isCream = tone === "cream";
  const surface = isCream ? "bg-[#F6F2EB] text-[#0A0A0D]" : "bg-[#111116] text-[#F6F2EB]";
  const muted = isCream ? "text-[#0A0A0D]/65" : "text-white/65";

  return (
    <div className={`relative w-full max-w-[360px] pt-9 ${className}`}>
      <div className="absolute left-6 top-0 h-11 overflow-hidden flex items-end pointer-events-none">
        <div className="-mb-3">
          <DexMascot bare colorway={isCream ? "crimson" : "cream"} size={50} tilt={6} />
        </div>
      </div>

      <div className={`${surface} p-6`}>
        <h3 className="text-[19px] font-black tracking-[-0.03em]">Cookie iklan</h3>
        <p className={`mt-1.5 text-[13px] leading-relaxed ${muted}`}>
          Izinkan cookie untuk mendukung server DexKomik tetap gratis dan cepat.
        </p>
        <div className="mt-5 flex items-center gap-3">
          <button
            onClick={onAccept}
            className="flex-1 py-2.5 bg-[#0A0A0D] text-[#F6F2EB] text-[13px] font-bold hover:bg-[#FF3B3B] cursor-pointer transition-colors"
            style={isCream ? undefined : { background: "#FF3B3B", color: "#F6F2EB" }}
          >
            Izinkan
          </button>
          <button
            onClick={onDecline}
            className={`py-2.5 px-4 text-[13px] font-semibold underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B] ${muted}`}
          >
            Tolak
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   5. DexMaintenance — Full-Bleed Solid Swiss Poster
   No wireframe card box, no fake mono chrome header, no stripe formula.
   ========================================================= */
export type DexSystemState = "500" | "maintenance" | "offline";

const SYSTEM_COPY: Record<DexSystemState, { bg: string; label: string; title: string; sub: string; btn: string }> = {
  "500": {
    bg: "#FF3B3B",
    label: "500",
    title: "Server lagi kaget.",
    sub: "Ada kendala sementara di sisi server. Coba muat ulang sebentar lagi.",
    btn: "Muat ulang",
  },
  maintenance: {
    bg: "#FFD63B",
    label: "MAINT",
    title: "Lagi dirapiin sebentar.",
    sub: "Pembaruan reader engine sedang berlangsung. Kembali beberapa saat lagi.",
    btn: "Cek status",
  },
  offline: {
    bg: "#F6F2EB",
    label: "OFF",
    title: "Koneksi terputus.",
    sub: "Periksa internetmu untuk lanjut membaca chapter terbaru.",
    btn: "Coba lagi",
  },
};

export function DexMaintenance({
  state = "maintenance",
  onRetry,
  className = "",
}: {
  state?: DexSystemState;
  onRetry?: () => void;
  className?: string;
}) {
  const c = SYSTEM_COPY[state];
  return (
    <div
      className={`w-full text-[#0A0A0D] p-8 sm:p-11 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8 overflow-hidden ${className}`}
      style={{ background: c.bg }}
    >
      <div className="max-w-md">
        <div className="text-6xl sm:text-7xl font-black tracking-[-0.06em] leading-[0.88] tabular-nums">
          {c.label}
        </div>
        <h2 className="mt-4 text-2xl sm:text-3xl font-black tracking-[-0.03em] leading-tight">
          {c.title}
        </h2>
        <p className="mt-2 text-[13px] font-medium leading-relaxed opacity-75">
          {c.sub}
        </p>
        <button
          onClick={onRetry}
          className="mt-6 px-6 py-2.5 bg-[#0A0A0D] text-[#F6F2EB] text-[13px] font-bold cursor-pointer hover:opacity-85 transition-opacity"
        >
          {c.btn}
        </button>
      </div>

      <div className="shrink-0 self-end">
        <DexMascot
          bare
          size={84}
          expression={state === "maintenance" ? "sleepy" : state === "500" ? "confused" : "upsideDown"}
          colorway={state === "maintenance" ? "yellow" : state === "500" ? "crimson" : "cream"}
        />
      </div>
    </div>
  );
}
