"use client";

import { useState } from "react";
import { DexMascot } from "./DexMascot";
import type { DexCardTone } from "./DexComicKit";

const CUTE_CSS = `
  .dc-paper { background:#F4F0E8; color:#0A0A0D; background-image:radial-gradient(rgba(10,10,13,.055) 1px,transparent 0); background-size:7px 7px; }
  .dc-carbon { background:#111116; color:#F4F0E8; box-shadow:inset 0 1px 0 rgba(255,255,255,.075),0 0 0 1px rgba(255,255,255,.08); }
  @keyframes dc-eq { 0%,100%{transform:scaleY(.28)} 50%{transform:scaleY(1)} }
  @keyframes dc-twinkle { 0%,100%{transform:scale(1);opacity:.85} 50%{transform:scale(.45);opacity:.25} }
  @keyframes dc-burst { 0%{transform:translate(0,0) scale(1);opacity:1} 45%{opacity:1} 100%{transform:translate(var(--bx),var(--by)) scale(.2);opacity:0} }
  @keyframes dc-orb-pop { 0%{transform:scale(.84)} 45%{transform:scale(1.13)} 75%{transform:scale(.97)} 100%{transform:scale(1)} }
  @keyframes dc-roll { from{transform:translateY(110%);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes dc-hop { 0%,100%{transform:translateY(0) scale(1,1)} 30%{transform:translateY(-6px) scale(.93,1.08)} 60%{transform:translateY(0) scale(1.06,.94)} }
  @keyframes dc-rock { 0%,100%{transform:rotate(-8deg)} 50%{transform:rotate(8deg)} }
  @keyframes dc-slide { from{opacity:0;transform:translateY(-6px) scale(.96)} to{opacity:1;transform:translateY(0) scale(1)} }
  @keyframes dc-ring { 0%{transform:scale(.92);opacity:.8} 100%{transform:scale(1.45);opacity:0} }
  .dc-eq { transform-origin:center; animation:dc-eq .82s ease-in-out infinite; }
  .dc-twinkle { animation:dc-twinkle 1.8s ease-in-out infinite; }
  .dc-burst { animation:dc-burst .72s cubic-bezier(.22,1,.36,1) forwards; }
  .dc-orb-pop { animation:dc-orb-pop .42s cubic-bezier(.34,1.56,.64,1); }
  .dc-roll { animation:dc-roll .28s cubic-bezier(.22,1,.36,1) both; }
  .dc-hop { animation:dc-hop .95s cubic-bezier(.36,0,.2,1) infinite; }
  .dc-rock { animation:dc-rock 2.2s ease-in-out infinite; }
  .dc-slide { animation:dc-slide .28s cubic-bezier(.22,1,.36,1) both; }
  .dc-ring { animation:dc-ring .65s cubic-bezier(.22,1,.36,1) forwards; }
  .dc-tactile { transition:transform .16s cubic-bezier(.22,1,.36,1), background-color .25s, color .25s; }
  .dc-tactile:active { transform:scale(.94); }
  @media (prefers-reduced-motion:reduce) { .dc-eq,.dc-twinkle,.dc-burst,.dc-orb-pop,.dc-roll,.dc-hop,.dc-rock,.dc-slide,.dc-ring { animation:none!important; } }
`;

/* =========================================================
   1. DexThemeToggle — Cute Mascot Day/Night Pill Switch
   ========================================================= */
export function DexThemeToggle({
  dark: controlledDark,
  onChange,
  className = "",
}: {
  dark?: boolean;
  onChange?: (dark: boolean) => void;
  className?: string;
}) {
  const [inner, setInner] = useState(true);
  const isDark = controlledDark ?? inner;

  const toggle = () => {
    const next = !isDark;
    setInner(next);
    onChange?.(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
      className={`relative w-[124px] h-[58px] rounded-full p-1.5 cursor-pointer flex items-center transition-colors duration-300 dc-tactile ${
        isDark ? "bg-[#16161D] border border-white/15" : "bg-[#F4F0E8] border border-black/10"
      } ${className}`}
    >
      <style>{CUTE_CSS}</style>

      {/* Tiny geometric stars in night mode */}
      <span
        className="absolute left-5 top-3.5 w-1.5 h-1.5 rounded-full bg-[#FFD63B] transition-opacity duration-300 dc-twinkle"
        style={{ opacity: isDark ? 1 : 0 }}
      />
      <span
        className="absolute left-9 bottom-4 w-1 h-1 rounded-full bg-[#F4F0E8] transition-opacity duration-300 dc-twinkle"
        style={{ opacity: isDark ? 0.7 : 0, animationDelay: "0.6s" }}
      />
      <span
        className="absolute left-12 top-5 w-1 h-1 rounded-full bg-[#FFD63B] transition-opacity duration-300 dc-twinkle"
        style={{ opacity: isDark ? 0.6 : 0, animationDelay: "1.1s" }}
      />

      {/* Warm cream day dots */}
      <span
        className="absolute right-5 top-4 w-2 h-2 rounded-full bg-[#FF3B3B] transition-opacity duration-300"
        style={{ opacity: isDark ? 0 : 0.85 }}
      />
      <span
        className="absolute right-9 bottom-3.5 w-1.5 h-1.5 rounded-full bg-[#FFD63B] transition-opacity duration-300"
        style={{ opacity: isDark ? 0 : 1 }}
      />

      {/* Sliding mascot knob */}
      <span
        className="relative z-10 w-[46px] h-[46px] rounded-full grid place-items-center"
        style={{
          background: isDark ? "#F4F0E8" : "#FFD63B",
          transform: isDark ? "translateX(64px)" : "translateX(0px)",
          transition: "transform 0.42s cubic-bezier(0.34,1.56,0.64,1), background-color 0.3s",
        }}
      >
        <span className={isDark ? "dc-rock" : ""}>
          <DexMascot
            bare
            size={28}
            colorway={isDark ? "cream" : "yellow"}
            expression={isDark ? "sleepy" : "normal"}
            tilt={isDark ? -4 : 8}
          />
        </span>
      </span>
    </button>
  );
}

/* =========================================================
   2. DexLikeOrb — Squishy Rounded Pill Like + Dot Burst
   ========================================================= */
const BURST_DOTS = [
  { bx: "-104px", by: "-42px", c: "#FF3B3B", s: 8 },
  { bx: "102px",  by: "-44px", c: "#FFD63B", s: 9 },
  { bx: "-118px", by: "6px",   c: "#FFD63B", s: 7 },
  { bx: "116px",  by: "8px",   c: "#FF3B3B", s: 7 },
  { bx: "-72px",  by: "48px",  c: "#FF3B3B", s: 7 },
  { bx: "74px",   by: "46px",  c: "#FFD63B", s: 8 },
];

export function DexLikeOrb({
  initialCount = 128,
  tone = "cream",
  onToggle,
  className = "",
}: {
  initialCount?: number;
  tone?: DexCardTone;
  onToggle?: (liked: boolean) => void;
  className?: string;
}) {
  const [liked, setLiked] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const count = initialCount + (liked ? 1 : 0);
  const isCream = tone === "cream";

  const click = () => {
    const next = !liked;
    setLiked(next);
    if (next) setBurstKey((k) => k + 1);
    onToggle?.(next);
  };

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <style>{CUTE_CSS}</style>

      {/* Clean geometric dot burst */}
      {burstKey > 0 && (
        <div key={burstKey} className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          {BURST_DOTS.map((d, i) => (
            <span
              key={i}
              className="absolute rounded-full dc-burst"
              style={{
                width: d.s + 2,
                height: d.s + 2,
                background: d.c,
                "--bx": d.bx,
                "--by": d.by,
              } as React.CSSProperties}
            />
          ))}
        </div>
      )}

      <button
        onClick={click}
        className={`relative z-10 inline-flex items-center gap-3 pl-3 pr-6 py-2.5 rounded-full cursor-pointer dc-tactile ${
          liked ? "bg-[#FF3B3B] text-[#F4F0E8] dc-orb-pop" : isCream ? "dc-paper" : "dc-carbon"
        }`}
      >
        <span
          className="w-10 h-10 rounded-full grid place-items-center transition-colors duration-200"
          style={{ background: liked ? "#0A0A0D" : isCream ? "#FF3B3B" : "#1F1F28" }}
        >
          <DexMascot
            bare
            size={24}
            colorway={liked ? "crimson" : "cream"}
            expression={liked ? "wink" : "normal"}
          />
        </span>

        <span className="text-[14px] font-black tracking-[-0.02em]">
          {liked ? "Suka!" : "Suka"}
        </span>

        <span className="inline-block overflow-hidden h-[20px] leading-[20px]">
          <span key={count} className={`inline-block font-mono text-[14px] font-black tabular-nums ${liked ? "dc-roll" : "opacity-60"}`}>
            {count}
          </span>
        </span>
      </button>
    </div>
  );
}

/* =========================================================
   3. DexSearchPill — Expanding Capsule Search + Suggestions
   ========================================================= */
const DEFAULT_SUGGESTIONS = ["Blue Lock", "Wind Breaker", "KAMUDO", "Plaything"];

export function DexSearchPill({
  suggestions = DEFAULT_SUGGESTIONS,
  tone = "cream",
  onSearch,
  className = "",
}: {
  suggestions?: string[];
  tone?: DexCardTone;
  onSearch?: (query: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const isCream = tone === "cream";
  const filtered = suggestions.filter((s) => s.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <style>{CUTE_CSS}</style>

      <div
        className={`relative flex items-center rounded-full h-[54px] overflow-hidden ${
          isCream ? "dc-paper" : "dc-carbon"
        }`}
        style={{
          width: open ? 320 : 54,
          transition: "width 0.42s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Cari komik"
          className="w-[54px] h-[54px] shrink-0 rounded-full grid place-items-center cursor-pointer dc-tactile"
        >
          <DexMascot
            bare
            size={26}
            colorway={isCream ? "cream" : "crimson"}
            expression={query.length > 0 ? "wink" : "normal"}
            tilt={open ? 6 : 8}
          />
        </button>

        {open && (
          <>
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                onSearch?.(e.target.value);
              }}
              placeholder="Cari manga, manhwa..."
              className="flex-1 min-w-0 bg-transparent text-[13.5px] font-semibold focus:outline-none placeholder:opacity-40"
            />
            <button
              onClick={() => {
                if (query) setQuery("");
                else setOpen(false);
              }}
              aria-label="Tutup pencarian"
              className="w-9 h-9 mr-2 shrink-0 rounded-full grid place-items-center text-sm font-black opacity-55 hover:opacity-100 hover:bg-[#FF3B3B] hover:text-[#F4F0E8] cursor-pointer transition-colors"
            >
              ×
            </button>
          </>
        )}
      </div>

      {open && filtered.length > 0 && (
        <div className="mt-3 flex flex-wrap justify-center gap-1.5 max-w-[320px] dc-slide">
          {filtered.map((item) => (
            <button
              key={item}
              onClick={() => {
                setQuery(item);
                onSearch?.(item);
              }}
              className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer dc-tactile ${
                query === item
                  ? "bg-[#FF3B3B] text-[#F4F0E8]"
                  : isCream
                    ? "bg-[#F4F0E8]/90 text-[#0A0A0D] hover:bg-[#FFD63B]"
                    : "bg-white/10 text-[#F4F0E8] hover:bg-[#FF3B3B]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   4. DexVolumePill — Ambient Reader Sound Toggle + Equalizer
   ========================================================= */
export function DexVolumePill({
  playing: controlled,
  label = "Lo-Fi Baca",
  tone = "cream",
  onChange,
  className = "",
}: {
  playing?: boolean;
  label?: string;
  tone?: DexCardTone;
  onChange?: (playing: boolean) => void;
  className?: string;
}) {
  const [inner, setInner] = useState(true);
  const on = controlled ?? inner;
  const isCream = tone === "cream";

  const toggle = () => {
    const next = !on;
    setInner(next);
    onChange?.(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={on ? "Matikan suara baca" : "Nyalakan suara baca"}
      className={`inline-flex items-center gap-3.5 pl-2.5 pr-5 py-2.5 rounded-full cursor-pointer dc-tactile ${
        isCream ? "dc-paper" : "dc-carbon"
      } ${className}`}
    >
      <style>{CUTE_CSS}</style>
      <span
        className="w-10 h-10 rounded-full grid place-items-center transition-colors duration-300"
        style={{ background: on ? "#FF3B3B" : isCream ? "#0A0A0D" : "#24242E" }}
      >
        <DexMascot
          bare
          size={22}
          colorway="cream"
          expression={on ? "normal" : "sleepy"}
        />
      </span>

      <div className="flex items-center gap-[3.5px] h-5">
        {[0, 0.22, 0.1, 0.34, 0.18].map((delay, i) => (
          <span
            key={i}
            className={`w-[3.5px] h-full rounded-full transition-all duration-300 ${on ? "dc-eq" : ""}`}
            style={{
              background: on ? (i % 2 === 0 ? "#FF3B3B" : "#0A0A0D") : "rgba(128,128,136,0.4)",
              ...(on && !isCream && i % 2 !== 0 ? { background: "#F4F0E8" } : {}),
              transform: on ? undefined : "scaleY(0.22)",
              animationDelay: `${delay}s`,
            }}
          />
        ))}
      </div>

      <span className="text-[12.5px] font-black tracking-[-0.01em] whitespace-nowrap">
        {on ? label : "Mati"}
      </span>
    </button>
  );
}

/* =========================================================
   5. DexScrollPet — Cute Floating Reading Companion Orb
   ========================================================= */
export function DexScrollPet({
  progress = 48,
  tone = "cream",
  className = "",
}: {
  progress?: number;
  tone?: DexCardTone;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(progress)));
  const isDone = pct === 100;
  const isHype = pct >= 75 && pct < 100;
  const isSleepy = pct <= 25;
  const isCream = tone === "cream";
  const R = 36;
  const C = 2 * Math.PI * R;
  const offset = C * (1 - pct / 100);

  const moodLabel = isDone ? "Selesai!" : isHype ? "Dikit lagi!" : isSleepy ? "Zzz..." : "Asik baca";
  const ringCol = isDone ? "#FFD63B" : "#FF3B3B";
  const animCls = isDone ? "dc-orb-pop" : isHype ? "dc-hop" : isSleepy ? "dc-rock" : "";

  return (
    <div className={`inline-flex items-center gap-4 ${className}`}>
      <style>{CUTE_CSS}</style>
      <div
        className={`relative w-[84px] h-[84px] rounded-full grid place-items-center ${
          isDone ? "bg-[#FFD63B] text-[#0A0A0D]" : isCream ? "dc-paper" : "dc-carbon"
        }`}
        style={{ transition: "background-color 0.3s" }}
      >
        {isDone && (
          <span className="absolute inset-0 rounded-full border-2 border-[#FFD63B] pointer-events-none dc-ring" />
        )}
        <svg viewBox="0 0 84 84" width="84" height="84" className="absolute inset-0">
          <circle
            cx="42"
            cy="42"
            r={R}
            fill="none"
            stroke={isCream ? "rgba(10,10,13,0.1)" : "rgba(244,240,232,0.12)"}
            strokeWidth="5"
          />
          <circle
            cx="42"
            cy="42"
            r={R}
            fill="none"
            stroke={ringCol}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={offset}
            transform="rotate(-90 42 42)"
            style={{ transition: "stroke-dashoffset 0.2s cubic-bezier(0.22,1,0.36,1)" }}
          />
        </svg>

        <div className={animCls}>
          <DexMascot
            bare
            size={36}
            colorway={isDone ? "yellow" : isCream ? "cream" : "dark"}
            expression={isDone ? "wink" : isSleepy ? "sleepy" : "normal"}
          />
        </div>
      </div>

      <div className="min-w-[86px]">
        <div className="text-2xl font-black tracking-[-0.04em] leading-none tabular-nums" style={{ color: isDone ? "#FFD63B" : "#FF3B3B" }}>
          {pct}%
        </div>
        <div className="mt-1 text-xs font-bold opacity-70">{moodLabel}</div>
      </div>
    </div>
  );
}
