"use client";

import { useEffect, useState } from "react";
import { DexMascot } from "./DexMascot";
import type { DexCardTone } from "./DexComicKit";

const FLOW_CSS = `
  .df-paper { background:#F4F0E8; color:#0A0A0D; background-image:radial-gradient(rgba(10,10,13,.055) 1px,transparent 0); background-size:7px 7px; }
  .df-carbon { background:#111116; color:#F4F0E8; box-shadow:inset 0 1px 0 rgba(255,255,255,.075),0 0 0 1px rgba(255,255,255,.08); }
  .df-halftone { background-image:radial-gradient(rgba(10,10,13,.15) 1.15px,transparent 0); background-size:6px 6px; }
  @keyframes df-bounce-down { 0%,100%{transform:translateY(-2px)} 50%{transform:translateY(3px)} }
  @keyframes df-pop { 0%{transform:scale(.88)} 55%{transform:scale(1.06)} 100%{transform:scale(1)} }
  @keyframes df-rock { 0%,100%{transform:rotate(-8deg)} 50%{transform:rotate(8deg)} }
  @keyframes df-roll { from{transform:translateY(110%);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes df-slide { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  .df-bounce-down { animation:df-bounce-down .95s ease-in-out infinite; }
  .df-pop { animation:df-pop .32s cubic-bezier(.34,1.56,.64,1); }
  .df-rock { animation:df-rock 2.1s ease-in-out infinite; }
  .df-roll { animation:df-roll .26s cubic-bezier(.22,1,.36,1) both; }
  .df-slide { animation:df-slide .3s cubic-bezier(.22,1,.36,1) both; }
  .df-tactile { transition:transform .16s cubic-bezier(.22,1,.36,1), background-color .22s, color .22s; }
  .df-tactile:active { transform:scale(.95); }
  @media (prefers-reduced-motion:reduce) { .df-bounce-down,.df-pop,.df-rock,.df-roll,.df-slide { animation:none!important; } }
`;

/* =========================================================
   1. DexReadingPill — Dynamic Island Morphing Reader Capsule
   ========================================================= */
export function DexReadingPill({
  title = "Blue Lock",
  chapter = "Ch. 372",
  progress = 64,
  tone = "cream",
  className = "",
}: {
  title?: string;
  chapter?: string;
  progress?: number;
  tone?: DexCardTone;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [autoScroll, setAutoScroll] = useState(false);
  const [saved, setSaved] = useState(false);
  const isCream = tone === "cream";
  const R = 11, C = 2 * Math.PI * R, offset = C * (1 - progress / 100);

  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <style>{FLOW_CSS}</style>
      <div
        className={`relative overflow-hidden transition-all duration-300 ${
          isCream ? "df-paper" : "df-carbon"
        }`}
        style={{
          width: expanded ? 336 : 244,
          borderRadius: expanded ? 30 : 9999,
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <button
          onClick={() => setExpanded((e) => !e)}
          className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 cursor-pointer"
          aria-expanded={expanded}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-full bg-[#FF3B3B] grid place-items-center shrink-0">
              <DexMascot
                bare
                size={18}
                colorway="crimson"
                expression={saved ? "wink" : "normal"}
              />
            </span>
            <span className="text-left min-w-0">
              <span className="block text-[12.5px] font-black tracking-[-0.02em] truncate leading-tight">
                {title}
              </span>
              <span className="block font-mono text-[10px] font-bold opacity-50 leading-tight mt-0.5">
                {chapter} · {autoScroll ? "AUTO" : `${progress}%`}
              </span>
            </span>
          </span>

          <span className="relative w-7 h-7 shrink-0 grid place-items-center">
            <svg viewBox="0 0 28 28" width="28" height="28">
              <circle cx="14" cy="14" r={R} fill="none" stroke={isCream ? "rgba(10,10,13,0.12)" : "rgba(244,240,232,0.14)"} strokeWidth="3" />
              <circle
                cx="14"
                cy="14"
                r={R}
                fill="none"
                stroke="#FF3B3B"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={offset}
                transform="rotate(-90 14 14)"
              />
            </svg>
          </span>
        </button>

        {expanded && (
          <div className="px-3.5 pb-3.5 pt-1 flex items-center justify-between gap-2 df-slide">
            <button className="w-10 h-10 rounded-full bg-black/5 hover:bg-[#0A0A0D] hover:text-[#F4F0E8] grid place-items-center text-sm font-black cursor-pointer df-tactile" aria-label="Chapter sebelumnya">
              ←
            </button>
            <button
              onClick={() => setAutoScroll((a) => !a)}
              className={`flex-1 h-10 rounded-full text-[12px] font-bold flex items-center justify-center gap-1.5 cursor-pointer df-tactile ${
                autoScroll ? "bg-[#FF3B3B] text-[#F4F0E8]" : "bg-[#0A0A0D] text-[#F4F0E8]"
              }`}
            >
              <span className={autoScroll ? "df-bounce-down inline-block" : ""}>↓</span>
              <span>{autoScroll ? "Berhenti" : "Auto-scroll"}</span>
            </button>
            <button
              onClick={() => setSaved((s) => !s)}
              aria-label="Simpan"
              className={`w-10 h-10 rounded-full grid place-items-center text-sm font-black cursor-pointer df-tactile ${
                saved ? "bg-[#FFD63B] text-[#0A0A0D] df-pop" : "bg-black/5 hover:bg-[#FFD63B] hover:text-[#0A0A0D]"
              }`}
            >
              {saved ? "★" : "☆"}
            </button>
            <button className="w-10 h-10 rounded-full bg-black/5 hover:bg-[#0A0A0D] hover:text-[#F4F0E8] grid place-items-center text-sm font-black cursor-pointer df-tactile" aria-label="Chapter berikutnya">
              →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   2. DexPageFlipper — Fanned Rounded Comic Page Deck
   ========================================================= */
export interface DexComicPage {
  num: string;
  label: string;
  bg: string;
  code: string;
}

const DEFAULT_PAGES: DexComicPage[] = [
  { num: "01", label: "Panel pembuka", bg: "#FF3B3B", code: "BOOM" },
  { num: "02", label: "Aksi tengah",   bg: "#FFD63B", code: "DASH" },
  { num: "03", label: "Plot twist",    bg: "#F4F0E8", code: "WAIT" },
];

export function DexPageFlipper({
  pages = DEFAULT_PAGES,
  className = "",
}: {
  pages?: DexComicPage[];
  className?: string;
}) {
  const [idx, setIdx] = useState(0);
  const [toss, setToss] = useState(false);

  const flip = () => {
    if (toss) return;
    setToss(true);
    setTimeout(() => {
      setIdx((i) => (i + 1) % pages.length);
      setToss(false);
    }, 300);
  };

  const order = [
    pages[(idx + 2) % pages.length],
    pages[(idx + 1) % pages.length],
    pages[idx],
  ];

  return (
    <div className={`inline-flex flex-col items-center gap-4 ${className}`}>
      <style>{FLOW_CSS}</style>
      <div className="relative w-[224px] h-[256px]">
        {order.map((pg, pos) => {
          const isTop = pos === 2;
          const rot = pos === 0 ? -7 : pos === 1 ? 6 : 0;
          const tx = pos === 0 ? -12 : pos === 1 ? 12 : 0;
          const sc = pos === 0 ? 0.91 : pos === 1 ? 0.95 : 1;
          return (
            <button
              key={`${pg.num}-${pos}`}
              onClick={isTop ? flip : undefined}
              className={`absolute inset-0 rounded-[32px] p-5 flex flex-col justify-between text-left text-[#0A0A0D] overflow-hidden ${
                isTop ? "cursor-pointer" : "pointer-events-none"
              }`}
              style={{
                background: pg.bg,
                transform: isTop && toss
                  ? "translateX(135px) rotate(18deg) scale(0.94)"
                  : `translateX(${tx}px) rotate(${rot}deg) scale(${sc})`,
                opacity: isTop && toss ? 0 : 1,
                zIndex: pos + 1,
                transition: "transform 0.36s cubic-bezier(0.22,1,0.36,1), opacity 0.28s ease",
              }}
            >
              <div className="absolute inset-0 df-halftone opacity-55 pointer-events-none" />
              <div className="relative z-10 flex items-center justify-between font-mono text-[10px] font-black">
                <span className="px-2 py-0.5 rounded-full bg-[#0A0A0D] text-[#F4F0E8]">
                  PG. {pg.num}
                </span>
                <span className="opacity-65">{pg.label}</span>
              </div>
              <div className="relative z-10">
                <div className="text-[48px] font-black tracking-[-0.07em] leading-[0.84]">
                  {pg.code}
                </div>
                {isTop && (
                  <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold opacity-70">
                    <span>Tap untuk geser</span>
                    <span>→</span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   3. DexGenrePills — Bouncy Multi-Select Genre Pill Cloud
   ========================================================= */
const DEFAULT_GENRES = [
  "Action", "Romance", "Fantasy", "Comedy", "Mystery", "Sport", "Sci-Fi", "Slice of Life",
];

export function DexGenrePills({
  genres = DEFAULT_GENRES,
  initial = ["Action", "Sport"],
  tone = "cream",
  onChange,
  className = "",
}: {
  genres?: string[];
  initial?: string[];
  tone?: DexCardTone;
  onChange?: (selected: string[]) => void;
  className?: string;
}) {
  const [selected, setSelected] = useState<string[]>(initial);
  const isCream = tone === "cream";

  const toggle = (g: string) => {
    setSelected((prev) => {
      const next = prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g];
      onChange?.(next);
      return next;
    });
  };

  return (
    <div className={`w-full max-w-[460px] flex flex-col items-center gap-4 ${className}`}>
      <style>{FLOW_CSS}</style>
      <div className="flex flex-wrap justify-center gap-2">
        {genres.map((g, i) => {
          const on = selected.includes(g);
          const activeBg = i % 3 === 1 ? "#FFD63B" : "#FF3B3B";
          const activeFg = i % 3 === 1 ? "#0A0A0D" : "#F4F0E8";
          return (
            <button
              key={g}
              onClick={() => toggle(g)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12.5px] font-bold cursor-pointer df-tactile ${
                on ? "df-pop" : isCream ? "df-paper hover:bg-[#FFD63B]" : "df-carbon hover:bg-[#FF3B3B]"
              }`}
              style={on ? { background: activeBg, color: activeFg } : undefined}
            >
              <span>{g}</span>
              <span
                className="text-xs font-black inline-block transition-transform duration-200"
                style={{ transform: on ? "rotate(45deg)" : "rotate(0deg)" }}
              >
                +
              </span>
            </button>
          );
        })}
      </div>

      <div className="inline-flex items-center gap-3 text-xs font-bold opacity-70">
        <span key={selected.length} className="tabular-nums df-roll">
          {selected.length} genre dipilih
        </span>
        {selected.length > 0 && (
          <button
            onClick={() => {
              setSelected([]);
              onChange?.([]);
            }}
            className="underline underline-offset-4 hover:text-[#FF3B3B] cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   4. DexTimerOrb — Circular Reading Session / Break Timer
   ========================================================= */
export function DexTimerOrb({
  initialMinutes = 5,
  tone = "cream",
  className = "",
}: {
  initialMinutes?: number;
  tone?: DexCardTone;
  className?: string;
}) {
  const [totalSec, setTotalSec] = useState(initialMinutes * 60);
  const [leftSec, setLeftSec] = useState(initialMinutes * 60);
  const [running, setRunning] = useState(false);
  const isCream = tone === "cream";

  useEffect(() => {
    if (!running || leftSec <= 0) return;
    const t = setInterval(() => {
      setLeftSec((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, leftSec]);

  const mm = String(Math.floor(leftSec / 60)).padStart(2, "0");
  const ss = String(leftSec % 60).padStart(2, "0");
  const R = 74, C = 2 * Math.PI * R;
  const pct = totalSec > 0 ? leftSec / totalSec : 0;
  const offset = C * (1 - pct);
  const isBreak = leftSec === 0;

  return (
    <div className={`inline-flex flex-col items-center gap-4 ${className}`}>
      <style>{FLOW_CSS}</style>
      <div className={`relative w-[196px] h-[196px] rounded-full grid place-items-center ${isBreak ? "bg-[#FFD63B] text-[#0A0A0D]" : isCream ? "df-paper" : "df-carbon"}`}>
        <svg viewBox="0 0 196 196" width="196" height="196" className="absolute inset-0">
          <circle cx="98" cy="98" r={R} fill="none" stroke={isCream ? "rgba(10,10,13,0.1)" : "rgba(244,240,232,0.12)"} strokeWidth="9" />
          <circle
            cx="98"
            cy="98"
            r={R}
            fill="none"
            stroke={isBreak ? "#0A0A0D" : running ? "#FF3B3B" : "#FFD63B"}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={offset}
            transform="rotate(-90 98 98)"
            style={{ transition: "stroke-dashoffset 0.5s linear, stroke 0.25s" }}
          />
        </svg>
        <div className="relative z-10 flex flex-col items-center gap-1">
          <div className={isBreak ? "df-rock" : ""}>
            <DexMascot
              bare
              size={30}
              colorway={isBreak ? "yellow" : isCream ? "cream" : "dark"}
              expression={isBreak ? "sleepy" : running ? "wink" : "normal"}
            />
          </div>
          <div className="text-[32px] font-black tracking-[-0.05em] tabular-nums leading-none mt-1">
            {mm}:{ss}
          </div>
          <div className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-50">
            {isBreak ? "Istirahat!" : running ? "Fokus baca" : "Siap"}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {[1, 5, 25].map((m) => (
          <button
            key={m}
            onClick={() => {
              setRunning(false);
              setTotalSec(m * 60);
              setLeftSec(m * 60);
            }}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold cursor-pointer df-tactile ${
              totalSec === m * 60 ? "bg-[#FFD63B] text-[#0A0A0D]" : isCream ? "df-paper" : "df-carbon"
            }`}
          >
            {m}m
          </button>
        ))}
        <button
          onClick={() => {
            if (isBreak) {
              setLeftSec(totalSec);
              setRunning(true);
            } else {
              setRunning((r) => !r);
            }
          }}
          className="px-5 py-1.5 rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-[12px] font-bold cursor-pointer df-tactile"
        >
          {isBreak ? "Ulang" : running ? "Jeda" : "Mulai"}
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   5. DexDownloadPill — Morphing Offline Chapter Capsule
   ========================================================= */
export function DexDownloadPill({
  label = "Unduh Ch. 372",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (phase !== "loading") return;
    const t = setInterval(() => {
      setPct((p) => {
        if (p >= 100) {
          clearInterval(t);
          setPhase("done");
          return 100;
        }
        return Math.min(100, p + 8);
      });
    }, 90);
    return () => clearInterval(t);
  }, [phase]);

  const click = () => {
    if (phase === "idle") {
      setPct(0);
      setPhase("loading");
    } else if (phase === "done") {
      setPct(0);
      setPhase("idle");
    }
  };

  return (
    <button
      onClick={click}
      className={`relative h-[52px] rounded-full overflow-hidden flex items-center justify-center gap-2.5 cursor-pointer df-tactile ${
        phase === "done" ? "bg-[#FFD63B] text-[#0A0A0D] df-pop" : "bg-[#FF3B3B] text-[#F4F0E8]"
      } ${className}`}
      style={{
        width: phase === "loading" ? 236 : phase === "done" ? 224 : 188,
        transition: "width 0.36s cubic-bezier(0.22,1,0.36,1), background-color 0.28s",
      }}
    >
      <style>{FLOW_CSS}</style>

      {phase === "loading" && (
        <span
          className="absolute inset-y-0 left-0 bg-[#0A0A0D]/30 pointer-events-none"
          style={{ width: `${pct}%`, transition: "width 0.1s linear" }}
        />
      )}

      <span className="relative z-10 flex items-center gap-2.5 text-[13.5px] font-black tracking-[-0.01em] whitespace-nowrap">
        {phase === "idle" && (
          <>
            <span>↓</span>
            <span>{label}</span>
          </>
        )}
        {phase === "loading" && (
          <>
            <span className="df-bounce-down inline-block">↓</span>
            <span className="font-mono tabular-nums">{pct}%</span>
          </>
        )}
        {phase === "done" && (
          <>
            <DexMascot bare size={22} colorway="yellow" expression="wink" />
            <span>Tersimpan ✓</span>
          </>
        )}
      </span>
    </button>
  );
}
