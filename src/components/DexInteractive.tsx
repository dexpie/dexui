"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DexMascot } from "./DexMascot";

/* =========================================================
   1. DexCommandPalette — Keyboard-navigable Ctrl+K switcher
   (Inspired by Scene 5 of the DexKomik promo video)
   ========================================================= */
export interface DexCommandItem {
  id: string;
  label: string;
  subtitle: string;
  tag?: string;
  accent?: string;
}

const DEFAULT_COMMANDS: DexCommandItem[] = [
  { id: "dexkomik", label: "DexKomik", subtitle: "dexkomik.web.id", tag: "OPEN ↵", accent: "#FF3B3B" },
  { id: "wrapped",  label: "Wrapped 2026", subtitle: "Setahun baca di DexKomik", accent: "#FFD63B" },
  { id: "anime",    label: "DexAnime", subtitle: "Streaming anime · Beta", accent: "#A855F7" },
  { id: "novel",    label: "Web Novel", subtitle: "Light Novel & Buku", accent: "#0EA5E9" },
  { id: "discord",  label: "Discord", subtitle: "Komunitas & notif update", accent: "#5865F2" },
];

export function DexCommandPalette({
  items = DEFAULT_COMMANDS,
  open = true,
  onSelect,
  onClose,
  className = "",
}: {
  items?: DexCommandItem[];
  open?: boolean;
  onSelect?: (item: DexCommandItem) => void;
  onClose?: () => void;
  className?: string;
}) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.subtitle.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      onSelect?.(filtered[activeIdx]);
    } else if (e.key === "Escape") {
      onClose?.();
    }
  };

  return (
    <div
      className={`w-full max-w-[460px] bg-[#0A0A0D] text-[#F6F2EB] border border-white/15 overflow-hidden ${className}`}
    >
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/15">
        <span className="font-mono text-[11px] font-bold tracking-widest text-[#FF3B3B]">⌘K</span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Cari halaman atau fitur Dex..."
          className="flex-1 bg-transparent text-sm font-medium focus:outline-none placeholder:text-white/35"
        />
        <span className="font-mono text-[10px] px-1.5 py-0.5 border border-white/20 text-white/45">
          ESC
        </span>
      </div>

      <div className="divide-y divide-white/10 max-h-[260px] overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="py-8 text-center font-mono text-xs text-white/40">
            TIDAK DITEMUKAN
          </div>
        ) : (
          filtered.map((item, idx) => {
            const on = idx === activeIdx;
            return (
              <button
                key={item.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => onSelect?.(item)}
                className={[
                  "w-full flex items-center gap-3.5 px-4 py-3 text-left transition-colors cursor-pointer",
                  on ? "bg-white/10" : "bg-transparent hover:bg-white/5",
                ].join(" ")}
              >
                <span
                  className="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0"
                  style={{ background: item.accent ?? "#FF3B3B" }}
                >
                  <DexMascot
                    bare
                    colorway={item.accent === "#FFD63B" ? "yellow" : "crimson"}
                    size={22}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-extrabold tracking-tight truncate">{item.label}</div>
                  <div className="text-xs text-white/50 truncate">{item.subtitle}</div>
                </div>
                {on && (
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 border border-[#FF3B3B]/60 text-[#FF7D7D] shrink-0">
                    {item.tag ?? "↵"}
                  </span>
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

/* =========================================================
   2. DexDock — Floating Ecosystem Dock with magnetic hover
   (Inspired by Scene 4 of the DexKomik promo video)
   ========================================================= */
export interface DexDockItem {
  id: string;
  label: string;
  color: string;
  short: string;
  active?: boolean;
  isMascot?: boolean;
}

const DEFAULT_DOCK: DexDockItem[] = [
  { id: "home",    label: "Home",    color: "#1E1E26", short: "HM" },
  { id: "wrapped", label: "Wrapped", color: "#FFD63B", short: "26" },
  { id: "discord", label: "Discord", color: "#5865F2", short: "DC" },
  { id: "komik",   label: "DexKomik", color: "#FF3B3B", short: "DK", active: true, isMascot: true },
  { id: "anime",   label: "Anime",   color: "#7C3AED", short: "AN" },
  { id: "novel",   label: "Novel",   color: "#0284C7", short: "NV" },
  { id: "search",  label: "Search",  color: "#1E1E26", short: "⌘K" },
];

export function DexDock({
  items = DEFAULT_DOCK,
  onSelect,
  className = "",
}: {
  items?: DexDockItem[];
  onSelect?: (item: DexDockItem) => void;
  className?: string;
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  return (
    <div
      onMouseLeave={() => setHoverIdx(null)}
      className={[
        "inline-flex items-end gap-2.5 px-3.5 py-2.5 rounded-[22px]",
        "bg-[#0F0F14]/95 border border-white/15",
        className,
      ].join(" ")}
    >
      {items.map((item, idx) => {
        const dist = hoverIdx === null ? 99 : Math.abs(hoverIdx - idx);
        const scale = dist === 0 ? 1.24 : dist === 1 ? 1.1 : 1;
        const lift = dist === 0 ? -8 : dist === 1 ? -3 : 0;
        const darkText = item.color === "#FFD63B";
        return (
          <button
            key={item.id}
            onMouseEnter={() => setHoverIdx(idx)}
            onClick={() => onSelect?.(item)}
            title={item.label}
            className="relative flex flex-col items-center cursor-pointer transition-transform duration-150 ease-out"
            style={{ transform: `translateY(${lift}px) scale(${scale})` }}
          >
            <span
              className="w-11 h-11 rounded-[12px] flex items-center justify-center font-mono text-xs font-black tracking-tight"
              style={{
                background: item.color,
                color: darkText ? "#0A0A0D" : "#F6F2EB",
              }}
            >
              {item.isMascot ? <DexMascot bare colorway="crimson" size={26} /> : item.short}
            </span>
            {item.active && (
              <span className="mt-1.5 w-1 h-1 rounded-full bg-[#F6F2EB]" />
            )}
          </button>
        );
      })}
    </div>
  );
}

/* =========================================================
   3. DexToggleTabs — Flat Neo-Swiss sliding segmented tabs
   ========================================================= */
export function DexToggleTabs<T extends string>({
  options,
  value,
  onChange,
  variant = "dark",
  className = "",
}: {
  options: readonly T[];
  value: T;
  onChange: (next: T) => void;
  variant?: "dark" | "cream";
  className?: string;
}) {
  const idx = Math.max(0, options.indexOf(value));
  const widthPct = 100 / options.length;
  const isCream = variant === "cream";

  return (
    <div
      className={[
        "relative inline-grid border p-1 select-none",
        isCream ? "bg-[#F6F2EB] border-[#0A0A0D]/20 text-[#0A0A0D]" : "bg-[#0A0A0D] border-white/20 text-[#F6F2EB]",
        className,
      ].join(" ")}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {/* Crisp sliding active block */}
      <span
        aria-hidden="true"
        className="absolute top-1 bottom-1 left-1 bg-[#FF3B3B] transition-transform duration-200 ease-out"
        style={{
          width: `calc(${widthPct}% - ${(8 / options.length).toFixed(2)}px)`,
          transform: `translateX(${idx * 100}%)`,
        }}
      />
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={[
              "relative z-10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.1em] cursor-pointer transition-colors duration-150 whitespace-nowrap",
              active ? "text-[#0A0A0D]" : isCream ? "text-[#0A0A0D]/55" : "text-white/60",
            ].join(" ")}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

/* =========================================================
   4. DexReaderHUD — Progress hairline + peeking Back-to-Top
   ========================================================= */
export function DexReaderHUD({
  chapter = 240,
  onPrev,
  onNext,
  className = "",
}: {
  chapter?: number;
  onPrev?: () => void;
  onNext?: () => void;
  className?: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setPct(max > 0 ? Math.round((el.scrollTop / max) * 100) : 0);
  };

  const scrollTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`relative w-full max-w-[420px] h-[250px] border border-white/15 bg-[#0A0A0D] text-[#F6F2EB] overflow-hidden flex flex-col ${className}`}>
      {/* Top 3px hairline reading progress */}
      <div className="h-[3px] w-full bg-white/10 shrink-0">
        <div
          className="h-full bg-[#FF3B3B] transition-[width] duration-100"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Minimal HUD bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 font-mono text-[11px] shrink-0">
        <button onClick={onPrev} className="text-white/55 hover:text-white cursor-pointer">
          ← CH.{chapter - 1}
        </button>
        <span className="font-bold tracking-widest">
          CH.{chapter} · {String(pct).padStart(2, "0")}%
        </span>
        <button onClick={onNext} className="text-[#FF3B3B] font-bold hover:opacity-80 cursor-pointer">
          CH.{chapter + 1} →
        </button>
      </div>

      {/* Mock vertical manga panels */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-3 space-y-2.5"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <div
            key={n}
            className="h-24 border border-white/10 flex items-center justify-between px-4"
            style={{
              background:
                n % 2 === 0
                  ? "#F6F2EB"
                  : "#14141A",
              color: n % 2 === 0 ? "#0A0A0D" : "#F6F2EB",
            }}
          >
            <span className="font-mono text-[11px] font-bold tracking-widest opacity-55">
              PANEL 0{n}
            </span>
            <span className="text-xs font-black tracking-tight">
              {n === 5 ? "TO BE CONTINUED." : "SCROLL ↓"}
            </span>
          </div>
        ))}
      </div>

      {/* Peeking Back-to-Top mascot FAB */}
      <button
        onClick={scrollTop}
        title="Kembali ke atas"
        className={[
          "absolute right-3.5 bottom-3.5 w-11 h-11 rounded-[12px] bg-[#FF3B3B] flex items-center justify-center",
          "transition-all duration-250 cursor-pointer border border-[#0A0A0D]",
          pct > 25 ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none",
        ].join(" ")}
      >
        <DexMascot bare colorway="crimson" size={26} />
      </button>
    </div>
  );
}
