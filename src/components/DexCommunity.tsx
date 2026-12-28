"use client";

import { useRef, useState } from "react";
import { DexMascot } from "./DexMascot";
import type { DexCardTone } from "./DexComicKit";

const COMM_CSS = `
  .dx-paper { background:#F4F0E8; color:#0A0A0D; background-image:radial-gradient(rgba(10,10,13,.055) 1px,transparent 0); background-size:7px 7px; }
  .dx-carbon { background:#111116; color:#F4F0E8; box-shadow:inset 0 1px 0 rgba(255,255,255,.075),0 0 0 1px rgba(255,255,255,.08); }
  .dx-halftone { background-image:radial-gradient(rgba(10,10,13,.16) 1.15px,transparent 0); background-size:6px 6px; }
  @keyframes dx-roll { from{transform:translateY(110%);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes dx-slide { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  @keyframes dx-bell { 0%,100%{transform:rotate(0)} 20%{transform:rotate(-14deg)} 40%{transform:rotate(12deg)} 60%{transform:rotate(-8deg)} 80%{transform:rotate(4deg)} }
  @keyframes dx-drift { from{transform:translateX(0)} to{transform:translateX(-50%)} }
  @keyframes dx-spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
  @keyframes dx-ping { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(.55);opacity:.45} }
  .dx-roll { animation:dx-roll .28s cubic-bezier(.22,1,.36,1) both; }
  .dx-slide { animation:dx-slide .34s cubic-bezier(.22,1,.36,1) both; }
  .dx-drift { animation:dx-drift 18s linear infinite; }
  .dx-ping { animation:dx-ping 1.2s ease-in-out infinite; }
  .dx-bell-btn:hover .dx-bell-ico { animation:dx-bell .55s ease-in-out; }
  .dx-retry:hover .dx-retry-g { animation:dx-spin .55s cubic-bezier(.22,1,.36,1); }
  .dx-tactile { transition:transform .14s cubic-bezier(.22,1,.36,1); }
  .dx-tactile:active { transform:scale(.965); }
  @media (prefers-reduced-motion:reduce) { .dx-roll,.dx-slide,.dx-drift,.dx-ping { animation:none!important; } }
`;

/* =========================================================
   1. DexReactionBar — Ink-Flood Fill + Rolling Counts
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
    <svg viewBox="-65 -72 130 144" width="21" height="23" aria-hidden="true">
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
    <div className={`inline-flex flex-wrap gap-2 ${className}`}>
      <style>{COMM_CSS}</style>
      {items.map((it) => {
        const flood = it.key === "hype" || it.key === "love" ? "#FF3B3B" : "#FFD63B";
        const fg = it.active ? "#0A0A0D" : isCream ? "#0A0A0D" : "#F4F0E8";
        const eyes = it.active ? flood : isCream ? "#F4F0E8" : "#111116";
        return (
          <button
            key={it.key}
            onClick={() => toggle(it.key)}
            className={`relative overflow-hidden flex items-center gap-2 px-4 py-2.5 cursor-pointer dx-tactile ${
              isCream ? "dx-paper" : "dx-carbon"
            }`}
          >
            <span
              className="absolute inset-0 pointer-events-none"
              style={{
                background: flood,
                transform: `translateY(${it.active ? "0%" : "105%"})`,
                transition: "transform 0.3s cubic-bezier(0.22,1,0.36,1)",
              }}
            />
            <span className="relative z-10 flex items-center gap-2" style={{ color: fg }}>
              <MiniMoodIcon kind={it.key} body={fg} eyes={eyes} />
              <span className="text-[13px] font-bold tracking-[-0.01em]">{it.label}</span>
              <span className="inline-block overflow-hidden h-[18px] leading-[18px]">
                <span key={it.count} className={`inline-block font-mono text-[12px] font-black tabular-nums opacity-75 ${it.active ? "dx-roll" : ""}`}>
                  {it.count}
                </span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* =========================================================
   2. DexRating — Magnetic Wave Proximity + Masked Verdict Roll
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
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const current = value ?? inner;
  const shown = hoverIdx ?? current;
  const isCream = tone === "cream";

  return (
    <div
      onMouseLeave={() => setHoverIdx(null)}
      className={`relative overflow-hidden inline-flex items-center gap-7 px-8 py-6 ${
        isCream ? "dx-paper" : "dx-carbon"
      } ${className}`}
    >
      <style>{COMM_CSS}</style>
      <div
        className="absolute top-0 inset-x-0 h-[3px] transition-colors duration-300"
        style={{ background: shown === 5 ? "#FFD63B" : shown >= 4 ? "#FF3B3B" : "#0A0A0D" }}
      />
      <div className="flex items-end gap-2.5 h-[52px]">
        {[1, 2, 3, 4, 5].map((n) => {
          const lit = n <= shown;
          const dist = hoverIdx === null ? 3 : Math.abs(n - hoverIdx);
          const wave = hoverIdx === null ? (lit ? 0.35 : 0) : Math.max(0, 1 - dist * 0.42);
          return (
            <button
              key={n}
              onMouseEnter={() => setHoverIdx(n)}
              onClick={() => {
                setInner(n);
                onChange?.(n);
              }}
              aria-label={`Beri nilai ${n} dari 5`}
              className="cursor-pointer"
              style={{
                transform: `translateY(${(-2 - wave * 10).toFixed(1)}px) scale(${(0.94 + wave * 0.2).toFixed(2)})`,
                opacity: lit ? 1 : 0.24,
                transition: "transform 0.24s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s",
              }}
            >
              <DexMascot
                bare
                size={38}
                expression={n === 5 && lit ? "wink" : lit ? "normal" : "sleepy"}
                colorway={lit ? (shown === 5 ? "yellow" : "crimson") : isCream ? "cream" : "dark"}
                tilt={lit ? 8 : -4}
              />
            </button>
          );
        })}
      </div>

      <div className={`text-right min-w-[78px] pl-5 border-l ${isCream ? "border-[#0A0A0D]/15" : "border-white/15"}`}>
        <div className="flex items-baseline justify-end gap-0.5 overflow-hidden h-[34px]">
          <span key={shown} className="inline-block text-[32px] font-black tracking-[-0.05em] leading-none tabular-nums dx-roll">
            {shown}
          </span>
          <span className="text-xs font-bold opacity-40">/5</span>
        </div>
        <div className="overflow-hidden h-[18px]">
          <div
            key={VERDICTS[shown]}
            className="text-[12px] font-black tracking-[-0.01em] dx-roll"
            style={{ color: shown === 5 ? "#B8860B" : "#FF3B3B" }}
          >
            {VERDICTS[shown]}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   3. DexNotificationBell — Cascade + Click-to-Dismiss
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
  const rowRule = isCream ? "border-[#0A0A0D]/15" : "border-white/10";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";

  return (
    <div className={`relative inline-block ${className}`}>
      <style>{COMM_CSS}</style>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`dx-bell-btn dx-tactile relative w-12 h-12 grid place-items-center cursor-pointer ${
          isCream ? "dx-paper hover:bg-[#FFD63B]" : "dx-carbon hover:bg-[#FF3B3B]"
        }`}
        aria-label="Notifikasi"
      >
        <svg className="dx-bell-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unreadCount > 0 && (
          <span key={unreadCount} className="absolute -top-1.5 -right-1.5 min-w-[21px] h-[21px] px-1 bg-[#FF3B3B] text-[#F4F0E8] text-[10px] font-black tabular-nums grid place-items-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          className={`absolute right-0 mt-3 w-[320px] z-30 dx-slide ${isCream ? "dx-paper" : "dx-carbon"}`}
          style={{ borderTop: `3px solid ${isCream ? "#0A0A0D" : "#FF3B3B"}` }}
        >
          <div className="flex items-baseline justify-between px-5 pt-4 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-[18px] font-black tracking-[-0.03em]">Pembaruan</span>
              {unreadCount > 0 && <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B3B] dx-ping" />}
            </div>
            <button
              onClick={() =>
                setItems((prev) =>
                  unreadCount > 0 ? prev.map((i) => ({ ...i, unread: false })) : initial
                )
              }
              className={`text-[11px] font-semibold underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B] ${muted}`}
            >
              {unreadCount > 0 ? "Tandai semua" : "Reset"}
            </button>
          </div>
          {unreadCount === 0 ? (
            <div className={`border-t ${rowRule} py-8 flex flex-col items-center gap-2.5 dx-slide`}>
              <DexMascot bare colorway={isCream ? "cream" : "dark"} expression="wink" size={38} />
              <span className={`text-xs font-semibold ${muted}`}>Semua pembaruan sudah dibaca</span>
            </div>
          ) : (
            <div className={`border-t ${rowRule}`}>
              {items.map((it, i) => (
                <button
                  key={it.id}
                  onClick={() =>
                    setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, unread: false } : x)))
                  }
                  className={`w-full text-left px-5 py-3.5 flex items-start justify-between gap-3 border-b ${rowRule} cursor-pointer hover:bg-[#FF3B3B]/10 transition-colors dx-slide`}
                  style={{ animationDelay: `${i * 0.055}s` }}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${it.unread ? "bg-[#FF3B3B]" : isCream ? "bg-[#0A0A0D]/15" : "bg-white/20"}`} />
                    <span className={`text-[13px] leading-snug ${it.unread ? "font-bold" : "font-medium opacity-50 line-through"}`}>
                      {it.title}
                    </span>
                  </div>
                  <span className={`font-mono text-[10px] tabular-nums shrink-0 ${muted}`}>{it.time}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   4. DexCookieBanner — Reactive Mascot Consent Strip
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
  const [mood, setMood] = useState<"normal" | "wink" | "sleepy">("normal");
  if (!open) return null;
  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/60" : "text-white/60";

  return (
    <div className={`relative w-full max-w-[540px] pt-10 ${className}`}>
      <style>{COMM_CSS}</style>
      <div className="absolute left-7 top-0 h-14 overflow-hidden flex items-end pointer-events-none">
        <div
          className="-mb-2.5"
          style={{
            transform: mood === "wink" ? "translateY(-4px) scale(1.04) rotate(-3deg)" : mood === "sleepy" ? "translateY(8px) scale(0.95) rotate(6deg)" : "translateY(0)",
            transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          <DexMascot
            bare
            colorway={mood === "sleepy" ? "dark" : isCream ? "crimson" : "cream"}
            size={52}
            tilt={6}
            expression={mood === "wink" ? "wink" : mood === "sleepy" ? "sleepy" : "normal"}
          />
        </div>
      </div>

      <div className={`${isCream ? "dx-paper" : "dx-carbon"} px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div className="min-w-0">
          <div className="text-[16px] font-black tracking-[-0.02em]">Cookie iklan</div>
          <p className={`mt-0.5 text-[12px] leading-relaxed ${muted}`}>
            Bantu server DexKomik tetap gratis dan kencang.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onMouseEnter={() => setMood("sleepy")}
            onMouseLeave={() => setMood("normal")}
            onClick={onDecline}
            className={`px-3 py-2 text-[12px] font-semibold underline underline-offset-4 cursor-pointer dx-tactile hover:text-[#FF3B3B] ${muted}`}
          >
            Tolak
          </button>
          <button
            onMouseEnter={() => setMood("wink")}
            onMouseLeave={() => setMood("normal")}
            onClick={onAccept}
            className="px-5 py-2.5 text-[12px] font-bold cursor-pointer dx-tactile"
            style={isCream ? { background: "#0A0A0D", color: "#F4F0E8" } : { background: "#FF3B3B", color: "#F4F0E8" }}
          >
            Izinkan
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   5. DexMaintenance — Living Full-Bleed Kinetic Poster
   ========================================================= */
export type DexSystemState = "500" | "maintenance" | "offline";

const SYSTEM_COPY: Record<DexSystemState, { bg: string; label: string; wm: string; title: string; sub: string; btn: string }> = {
  "500": {
    bg: "#FF3B3B",
    label: "500",
    wm: "SERVER ERROR · 500 · ",
    title: "Server lagi kaget.",
    sub: "Ada kendala sementara di sisi server. Coba muat ulang sebentar lagi.",
    btn: "Muat ulang",
  },
  maintenance: {
    bg: "#FFD63B",
    label: "MAINT",
    wm: "SYSTEM UPDATE · MAINT · ",
    title: "Lagi dirapiin sebentar.",
    sub: "Pembaruan reader engine sedang berlangsung. Kembali beberapa saat lagi.",
    btn: "Cek status",
  },
  offline: {
    bg: "#F4F0E8",
    label: "OFF",
    wm: "SIGNAL LOST · OFFLINE · ",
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
  const ref = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const dx = e.clientX - (r.left + r.width * 0.78);
    const dy = e.clientY - (r.top + r.height * 0.65);
    const len = Math.hypot(dx, dy) || 1;
    setLook({
      x: (dx / Math.max(len, 120)) * 8,
      y: (dy / Math.max(len, 120)) * 8,
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => setLook({ x: 0, y: 0 })}
      className={`relative w-full text-[#0A0A0D] min-h-[340px] p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8 overflow-hidden ${className}`}
      style={{ background: c.bg }}
    >
      <style>{COMM_CSS}</style>
      <div className="absolute inset-0 dx-halftone opacity-50 pointer-events-none" />
      <div className="absolute top-3 left-0 right-0 overflow-hidden pointer-events-none select-none">
        <div className="flex whitespace-nowrap dx-drift text-[84px] sm:text-[116px] font-black tracking-[-0.06em] leading-none" style={{ color: "rgba(10,10,13,0.07)" }}>
          <span>{c.wm.repeat(4)}</span>
          <span>{c.wm.repeat(4)}</span>
        </div>
      </div>

      <div className="relative z-10 max-w-md dx-slide">
        <div className="inline-flex items-center gap-2 mb-3 text-[11px] font-black uppercase tracking-[0.14em] opacity-70">
          <span className="w-2 h-2 rounded-full bg-[#0A0A0D] dx-ping" />
          <span>Status</span>
        </div>
        <div className="text-6xl sm:text-7xl font-black tracking-[-0.06em] leading-[0.86] tabular-nums">
          {c.label}
        </div>
        <h2 className="mt-4 text-2xl sm:text-3xl font-black tracking-[-0.03em] leading-tight">
          {c.title}
        </h2>
        <p className="mt-2 text-[13px] font-medium leading-relaxed opacity-75">{c.sub}</p>
        <button
          onClick={onRetry}
          className="dx-retry dx-tactile mt-6 px-6 py-3 bg-[#0A0A0D] text-[#F4F0E8] text-[13px] font-bold inline-flex items-center gap-2 cursor-pointer hover:opacity-90"
        >
          <span className="dx-retry-g inline-block">↻</span>
          <span>{c.btn}</span>
        </button>
      </div>

      <div
        className="relative z-10 shrink-0 self-end transition-transform duration-150"
        style={{ transform: `translate(${look.x * 0.6}px, ${look.y * 0.4}px)` }}
      >
        <DexMascot
          bare
          size={138}
          expression={state === "maintenance" ? "sleepy" : state === "500" ? "confused" : "upsideDown"}
          colorway={state === "maintenance" ? "yellow" : state === "500" ? "crimson" : "cream"}
        />
      </div>
    </div>
  );
}
