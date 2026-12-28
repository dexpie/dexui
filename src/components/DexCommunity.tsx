"use client";

import { useState } from "react";
import { DexMascot } from "./DexMascot";

/* =========================================================
   1. DexReactionBar — Animated Neo-Swiss Mascot Reactions
   ========================================================= */
export type DexReactionKey = "hype" | "love" | "wow" | "sleepy" | "cool";

export interface DexReactionItem {
  key: DexReactionKey;
  label: string;
  count: number;
  active?: boolean;
}

const DEFAULT_REACTIONS: DexReactionItem[] = [
  { key: "hype",   label: "PEAK",   count: 42 },
  { key: "love",   label: "SUKA",   count: 28 },
  { key: "wow",    label: "KAGET",  count: 15 },
  { key: "sleepy", label: "NGANTUK", count: 3 },
  { key: "cool",   label: "KEREN",  count: 19 },
];

function MiniMoodIcon({ kind, body, eyes }: { kind: DexReactionKey; body: string; eyes: string }) {
  return (
    <svg viewBox="-65 -72 130 144" width="22" height="24" aria-hidden="true">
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
  onReact,
  className = "",
}: {
  initial?: DexReactionItem[];
  onReact?: (key: DexReactionKey, active: boolean) => void;
  className?: string;
}) {
  const [items, setItems] = useState(initial);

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
    <div className={`inline-flex flex-wrap border-t border-l border-white/15 bg-[#0A0A0D] ${className}`}>
      {items.map((it) => {
        const bg = it.active ? (it.key === "hype" || it.key === "love" ? "#FF3B3B" : "#FFD63B") : "transparent";
        const fg = it.active ? "#0A0A0D" : "#F6F2EB";
        return (
          <button
            key={it.key}
            onClick={() => toggle(it.key)}
            className="flex items-center gap-2 px-3.5 py-2.5 border-r border-b border-white/15 transition-transform active:scale-95 cursor-pointer"
            style={{ background: bg, color: fg }}
          >
            <MiniMoodIcon
              kind={it.key}
              body={it.active ? "#0A0A0D" : "#F6F2EB"}
              eyes={it.active ? bg : "#0A0A0D"}
            />
            <span className="font-mono text-[11px] font-black tracking-[0.08em]">{it.label}</span>
            <span className="font-mono text-xs font-bold tabular-nums opacity-75">{it.count}</span>
          </button>
        );
      })}
    </div>
  );
}

/* =========================================================
   2. DexRating — 5-Mascot Rating Picker
   ========================================================= */
const VERDICTS = ["PILIH", "SKIP", "MEH", "OKE", "BAGUS", "PEAK!"];

export function DexRating({
  value,
  onChange,
  className = "",
}: {
  value?: number;
  onChange?: (score: number) => void;
  className?: string;
}) {
  const [inner, setInner] = useState(value ?? 4);
  const [hover, setHover] = useState(0);
  const current = value ?? inner;
  const shown = hover || current;

  const pick = (n: number) => {
    setInner(n);
    onChange?.(n);
  };

  return (
    <div
      onMouseLeave={() => setHover(0)}
      className={`inline-flex items-center gap-4 px-5 py-4 border border-white/15 bg-[#0A0A0D] text-[#F6F2EB] ${className}`}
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
              style={{ transform: lit ? "translateY(-3px) scale(1.08)" : "scale(0.95)" }}
            >
              <DexMascot
                bare
                size={34}
                expression={n === 5 && lit ? "wink" : lit ? "normal" : "sleepy"}
                colorway={lit ? (shown === 5 ? "yellow" : "crimson") : "dark"}
                tilt={lit ? 8 : -4}
              />
            </button>
          );
        })}
      </div>
      <div className="pl-3 border-l border-white/15 text-left min-w-[78px]">
        <div className="font-mono text-lg font-black leading-none tabular-nums">
          {shown}<span className="text-white/35 text-xs">/5</span>
        </div>
        <div className="mt-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#FF3B3B]">
          {VERDICTS[shown]}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   3. DexNotificationBell — Animated Update Bell + Popover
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
  className = "",
}: {
  initial?: DexNotifItem[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(initial);
  const unreadCount = items.filter((i) => i.unread).length;

  const markAll = () => setItems((prev) => prev.map((i) => ({ ...i, unread: false })));

  return (
    <div className={`relative inline-block ${className}`}>
      <style>{`
        @keyframes dx-bell { 0%,100%{transform:rotate(0)} 20%{transform:rotate(-14deg)} 40%{transform:rotate(12deg)} 60%{transform:rotate(-8deg)} 80%{transform:rotate(4deg)} }
        .dx-bell-btn:hover .dx-bell-ico { animation: dx-bell 0.55s ease-in-out; }
      `}</style>
      <button
        onClick={() => setOpen((o) => !o)}
        className="dx-bell-btn relative w-12 h-12 bg-[#14141A] border border-white/20 text-[#F6F2EB] grid place-items-center cursor-pointer hover:border-[#FF3B3B] transition-colors"
        aria-label="Notifikasi"
      >
        <svg className="dx-bell-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 bg-[#FFD63B] text-[#0A0A0D] font-mono text-[10px] font-black grid place-items-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-[300px] bg-[#0A0A0D] text-[#F6F2EB] border border-white/20 z-30">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/15">
            <span className="font-mono text-[11px] font-bold tracking-[0.14em]">UPDATE</span>
            <button onClick={markAll} className="font-mono text-[10px] font-bold text-[#FF3B3B] cursor-pointer hover:underline">
              TANDAI DIBACA
            </button>
          </div>
          {unreadCount === 0 ? (
            <div className="py-6 flex flex-col items-center gap-2">
              <DexMascot bare colorway="dark" expression="wink" size={38} />
              <span className="font-mono text-[11px] text-white/50">SEMUA SUDAH DIBACA</span>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {items.map((it) => (
                <div key={it.id} className="px-4 py-3 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${it.unread ? "bg-[#FF3B3B]" : "bg-white/20"}`} />
                    <span className="text-xs font-bold leading-snug">{it.title}</span>
                  </div>
                  <span className="font-mono text-[10px] text-white/40 shrink-0">{it.time}</span>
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
   4. DexCookieBanner — Neo-Swiss Consent Card w/ Peeking Cat
   ========================================================= */
export function DexCookieBanner({
  open = true,
  onAccept,
  onDecline,
  className = "",
}: {
  open?: boolean;
  onAccept?: () => void;
  onDecline?: () => void;
  className?: string;
}) {
  if (!open) return null;
  return (
    <div className={`relative w-full max-w-[360px] pt-9 ${className}`}>
      {/* Peeking mascot sitting on top hairline */}
      <div className="absolute left-6 top-0 h-11 overflow-hidden flex items-end pointer-events-none">
        <div className="-mb-3">
          <DexMascot bare colorway="crimson" size={50} tilt={6} />
        </div>
      </div>

      <div className="bg-[#0A0A0D] text-[#F6F2EB] border border-white/25 p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFD63B]">
            COOKIE · IKLAN
          </span>
          <span className="font-mono text-[10px] text-white/40">DEXKOMIK</span>
        </div>
        <p className="mt-2.5 text-xs text-white/75 leading-relaxed">
          Izinkan cookie iklan untuk mendukung server DexKomik tetap gratis dan cepat?
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            onClick={onDecline}
            className="py-2 border border-white/25 text-xs font-bold uppercase tracking-[0.1em] hover:border-white cursor-pointer transition"
          >
            Tolak
          </button>
          <button
            onClick={onAccept}
            className="py-2 bg-[#FF3B3B] text-[#0A0A0D] text-xs font-black uppercase tracking-[0.1em] hover:opacity-90 cursor-pointer transition"
          >
            Izinkan
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   5. DexMaintenance — System Poster (500 / Maintenance / Offline)
   ========================================================= */
export type DexSystemState = "500" | "maintenance" | "offline";

const SYSTEM_COPY: Record<DexSystemState, { code: string; accent: string; title: string; sub: string; btn: string }> = {
  "500": {
    code: "ERR · 500",
    accent: "#FF3B3B",
    title: "Server lagi kaget.",
    sub: "Ada kendala di sisi server. Coba muat ulang beberapa detik lagi.",
    btn: "Muat Ulang",
  },
  maintenance: {
    code: "SYS · MAINT",
    accent: "#FFD63B",
    title: "Lagi dirapiin sebentar.",
    sub: "Update reader engine sedang berlangsung. Kembali lagi nanti.",
    btn: "Cek Status",
  },
  offline: {
    code: "NET · OFFLINE",
    accent: "#B8B2AA",
    title: "Koneksi terputus.",
    sub: "Periksa internetmu untuk lanjut membaca chapter terbaru.",
    btn: "Coba Lagi",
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
    <div className={`w-full bg-[#0A0A0D] text-[#F6F2EB] border border-white/15 flex flex-col justify-between overflow-hidden ${className}`}>
      <div className="px-6 py-4 flex items-center justify-between border-b border-white/15 font-mono text-xs font-bold tracking-[0.16em]">
        <span style={{ color: c.accent }}>{c.code}</span>
        <span className="text-white/40">DEXKOMIK.WEB.ID</span>
      </div>
      <div className="px-6 py-10 flex flex-col items-center text-center">
        <div
          className="w-20 h-20 rounded-[22px] grid place-items-center mb-5"
          style={{ background: c.accent }}
        >
          <DexMascot
            bare
            size={50}
            expression={state === "maintenance" ? "sleepy" : state === "500" ? "confused" : "upsideDown"}
            colorway={state === "maintenance" ? "yellow" : "crimson"}
          />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{c.title}</h2>
        <p className="mt-2 text-xs sm:text-sm text-white/60 max-w-md">{c.sub}</p>
        <button
          onClick={onRetry}
          className="mt-6 px-6 py-2.5 text-xs font-black uppercase tracking-[0.14em] text-[#0A0A0D] cursor-pointer hover:opacity-90 transition"
          style={{ background: c.accent }}
        >
          ↻ {c.btn}
        </button>
      </div>
      <div className="h-2.5 grid" style={{ gridTemplateColumns: "3fr 2fr 1fr 1fr" }}>
        <div style={{ background: c.accent }} />
        <div className="bg-[#F6F2EB]" />
        <div className="bg-[#B8B2AA]" />
        <div className="bg-[#1B1B22]" />
      </div>
    </div>
  );
}
