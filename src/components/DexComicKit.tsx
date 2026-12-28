"use client";

import { useEffect, useRef, useState } from "react";
import { DexMascot } from "./DexMascot";
import { DexAvatar } from "./DexExtras";

export type DexCardTone = "cream" | "dark";

const SHARED_MOTION_CSS = `
  .dx-paper { background:#F4F0E8; color:#0A0A0D; background-image:radial-gradient(rgba(10,10,13,.055) 1px,transparent 0); background-size:7px 7px; }
  .dx-carbon { background:#111116; color:#F4F0E8; box-shadow:inset 0 1px 0 rgba(255,255,255,.075),0 0 0 1px rgba(255,255,255,.08); }
  .dx-halftone { background-image:radial-gradient(rgba(10,10,13,.16) 1.15px,transparent 0); background-size:6px 6px; }
  .dx-tape-dark { background:#0A0A0D; background-image:repeating-linear-gradient(-45deg,rgba(244,240,232,.07) 0,rgba(244,240,232,.07) 6px,transparent 6px,transparent 12px); color:#F4F0E8; }
  .dx-tape-light { background:#F4F0E8; background-image:repeating-linear-gradient(-45deg,rgba(10,10,13,.08) 0,rgba(10,10,13,.08) 6px,transparent 6px,transparent 12px); color:#0A0A0D; }
  @keyframes dx-stamp { 0%{opacity:0;transform:scale(1.75) rotate(-18deg)} 55%{opacity:1;transform:scale(.92) rotate(-3deg)} 100%{opacity:1;transform:scale(1) rotate(-5deg)} }
  @keyframes dx-wipe { from{clip-path:inset(0 100% 0 0);opacity:.4} to{clip-path:inset(0 0 0 0);opacity:1} }
  @keyframes dx-ring { 0%{transform:scale(.45);opacity:.9} 100%{transform:scale(2.15);opacity:0} }
  @keyframes dx-roll { from{transform:translateY(110%);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes dx-draw { from{stroke-dashoffset:180} to{stroke-dashoffset:0} }
  @keyframes dx-modal { from{opacity:0;transform:translateY(20px) scale(.95)} to{opacity:1;transform:translateY(0) scale(1)} }
  @keyframes dx-slide { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  .dx-stamp { animation:dx-stamp .36s cubic-bezier(.34,1.56,.64,1) both; }
  .dx-wipe { animation:dx-wipe .42s cubic-bezier(.16,1,.3,1) both; }
  .dx-ring { animation:dx-ring .52s cubic-bezier(.22,1,.36,1) forwards; }
  .dx-roll { animation:dx-roll .28s cubic-bezier(.22,1,.36,1) both; }
  .dx-draw { stroke-dasharray:180; animation:dx-draw .65s cubic-bezier(.22,1,.36,1) both; }
  .dx-modal { animation:dx-modal .38s cubic-bezier(.22,1,.36,1) both; }
  .dx-slide { animation:dx-slide .36s cubic-bezier(.22,1,.36,1) both; }
  .dx-tactile { transition:transform .14s cubic-bezier(.22,1,.36,1); }
  .dx-tactile:active { transform:scale(.965); }
  .dx-notch { position: relative; }
  @media (prefers-reduced-motion:reduce) { .dx-stamp,.dx-wipe,.dx-ring,.dx-roll,.dx-draw,.dx-modal,.dx-slide { animation:none!important; } }
`;

/* =========================================================
   1. DexPollCard — Perforated Swiss Ballot + Count-Up + Stamp
   ========================================================= */
export interface DexPollOption {
  id: string;
  label: string;
  votes: number;
}

const DEFAULT_POLL: DexPollOption[] = [
  { id: "wrapped", label: "Sudah coba DexKomik Wrapped 2026", votes: 18 },
  { id: "android", label: "Lagi nunggu update APK v0.8.1", votes: 11 },
  { id: "both",    label: "Dua-duanya gas!", votes: 24 },
];

export function DexPollCard({
  question = "Fitur DexKomik favoritmu minggu ini?",
  options = DEFAULT_POLL,
  tone = "cream",
  notchBg = "#0A0A0D",
  onVote,
  className = "",
}: {
  question?: string;
  options?: DexPollOption[];
  tone?: DexCardTone;
  notchBg?: string;
  onVote?: (optionId: string) => void;
  className?: string;
}) {
  const [items, setItems] = useState(options);
  const [votedId, setVotedId] = useState<string | null>(null);
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    if (!votedId) {
      setGrown(false);
      return;
    }
    const raf = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(raf);
  }, [votedId, items]);

  const total = items.reduce((acc, o) => acc + o.votes, 0) || 1;
  const maxVotes = Math.max(...items.map((o) => o.votes));
  const isCream = tone === "cream";
  const rule = isCream ? "border-[#0A0A0D]/15" : "border-white/10";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";
  const barTrack = isCream ? "rgba(10,10,13,0.09)" : "rgba(244,240,232,0.1)";
  const barOther = isCream ? "rgba(10,10,13,0.28)" : "rgba(244,240,232,0.32)";

  const castVote = (id: string) => {
    if (votedId === id) return;
    setGrown(false);
    setItems((prev) =>
      prev.map((o) => {
        if (o.id === id) return { ...o, votes: o.votes + 1 };
        if (o.id === votedId) return { ...o, votes: Math.max(0, o.votes - 1) };
        return o;
      })
    );
    setVotedId(id);
    onVote?.(id);
  };

  return (
    <div
      className={`w-full max-w-[440px] dx-notch ${isCream ? "dx-paper" : "dx-carbon"} ${className}`}
      style={{
        "--dx-notch-bg": notchBg,
        borderTop: `3px solid ${isCream ? "#0A0A0D" : "#FF3B3B"}`,
      } as React.CSSProperties}
    >
      <style>{SHARED_MOTION_CSS}</style>
      <div className={`relative px-7 pt-6 pb-5 border-b border-dashed ${rule} flex items-center justify-between`}>
        <span className="absolute -left-[7px] bottom-0 translate-y-1/2 w-[14px] h-[14px] rounded-full pointer-events-none" style={{ background: notchBg }} />
        <span className="absolute -right-[7px] bottom-0 translate-y-1/2 w-[14px] h-[14px] rounded-full pointer-events-none" style={{ background: notchBg }} />
        <span className={`font-mono text-[10px] font-bold tracking-[0.18em] ${muted}`}>
          DEXKOMIK · BALLOT #042
        </span>
        <span key={total} className={`font-mono text-[11px] font-black tabular-nums ${votedId ? "text-[#FF3B3B] dx-roll" : muted}`}>
          {total} suara
        </span>
      </div>

      <div className="px-7 pt-6 pb-7">
        <h3 className="text-[22px] font-black tracking-[-0.03em] leading-[1.15]">{question}</h3>

        <div className={`mt-6 border-b ${rule}`}>
          {items.map((o, idx) => {
            const pct = Math.round((o.votes / total) * 100);
            const isPicked = votedId === o.id;
            const isLead = votedId && o.votes === maxVotes;
            return (
              <button
                key={o.id}
                onClick={() => castVote(o.id)}
                className={`relative w-full text-left border-t ${rule} py-4 cursor-pointer group dx-tactile`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    {!votedId ? (
                      <span
                        className={`w-4 h-4 shrink-0 border-[1.5px] ${
                          isCream ? "border-[#0A0A0D]/40" : "border-white/40"
                        } group-hover:border-[#FF3B3B] group-hover:scale-110 transition-all`}
                      />
                    ) : (
                      <span
                        className="w-2.5 h-2.5 shrink-0"
                        style={{
                          background: isPicked
                            ? "#FF3B3B"
                            : isLead
                              ? "#FFD63B"
                              : isCream
                                ? "rgba(10,10,13,0.18)"
                                : "rgba(244,240,232,0.2)",
                        }}
                      />
                    )}
                    <span className={`text-[13.5px] leading-snug ${isPicked ? "font-black" : "font-semibold"}`}>
                      {o.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {isPicked && (
                      <span className="px-1.5 py-0.5 bg-[#FF3B3B] text-[#F4F0E8] font-mono text-[9px] font-black tracking-[0.12em] dx-stamp">
                        VOTED
                      </span>
                    )}
                    {votedId && (
                      <span className={`text-[16px] font-black tabular-nums tracking-tight ${isPicked ? "text-[#FF3B3B]" : muted}`}>
                        {pct}%
                      </span>
                    )}
                  </div>
                </div>

                {votedId && (
                  <div className="mt-3 h-[6px] w-full overflow-hidden" style={{ background: barTrack }}>
                    <div
                      className="h-full"
                      style={{
                        width: grown ? `${pct}%` : "0%",
                        background: isPicked ? "#FF3B3B" : barOther,
                        transition: `width 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.06}s`,
                      }}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className={`mt-4 flex items-center justify-between text-[11px] ${muted}`}>
          <span>{votedId ? "Klik opsi lain untuk pindah suara" : "Pilih satu opsi"}</span>
          {votedId ? (
            <button
              onClick={() => {
                setItems(options);
                setVotedId(null);
              }}
              className="font-semibold underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B]"
            >
              Reset
            </button>
          ) : (
            <span className="font-mono tabular-nums">ID · 2026</span>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   2. DexCommentBox — Spine Margin Note + Ink-Wipe Spoiler + Burst
   ========================================================= */
export function DexCommentBox({
  author = "dexpie",
  chapter = "Ch. 372",
  time = "4m",
  text = "Plot twist di panel terakhir gila banget — nggak nyangka dia balik tepat di halaman akhir!",
  spoiler = true,
  initialLikes = 14,
  tone = "cream",
  className = "",
}: {
  author?: string;
  chapter?: string;
  time?: string;
  text?: string;
  spoiler?: boolean;
  initialLikes?: number;
  tone?: DexCardTone;
  className?: string;
}) {
  const [revealed, setRevealed] = useState(!spoiler);
  const [liked, setLiked] = useState(false);

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";
  const chip = isCream ? "bg-[#0A0A0D] text-[#F4F0E8]" : "bg-[#FFD63B] text-[#0A0A0D]";
  const likes = initialLikes + (liked ? 1 : 0);

  return (
    <div
      className={`relative w-full max-w-[460px] ${isCream ? "dx-paper" : "dx-carbon"} p-6 overflow-hidden ${className}`}
      style={{ borderLeft: "4px solid #FF3B3B" }}
    >
      <style>{SHARED_MOTION_CSS}</style>
      <div className="flex items-start gap-4">
        <div className={liked ? "scale-105 transition-transform" : "transition-transform"}>
          <DexAvatar mood={liked ? "wink" : "cool"} palette="crimson" size={44} status="online" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[14px] font-black tracking-[-0.02em] truncate">@{author}</span>
              <span className={`px-1.5 py-0.5 text-[10px] font-bold tabular-nums shrink-0 ${chip}`}>
                {chapter}
              </span>
            </div>
            <span className={`font-mono text-[10px] tabular-nums shrink-0 ${muted}`}>{time}</span>
          </div>

          <div className="mt-3.5 relative min-h-[42px] flex items-center">
            {revealed ? (
              <p className="text-[13.5px] leading-relaxed font-medium dx-wipe">{text}</p>
            ) : (
              <button
                onClick={() => setRevealed(true)}
                className={`w-full py-3 px-4 flex items-center justify-between text-xs font-bold cursor-pointer dx-tactile hover:opacity-90 ${
                  isCream ? "dx-tape-dark" : "dx-tape-light"
                }`}
              >
                <span className="tracking-[0.06em] uppercase text-[11px]">Spoiler · Panel akhir</span>
                <span className="underline underline-offset-2 font-semibold">Buka</span>
              </button>
            )}
          </div>

          <div className={`mt-4 flex items-center gap-5 text-xs ${muted}`}>
            <button
              onClick={() => setLiked((l) => !l)}
              className={`relative inline-flex items-center gap-1.5 font-bold tabular-nums cursor-pointer dx-tactile ${
                liked ? "text-[#FF3B3B]" : "hover:text-[#FF3B3B]"
              }`}
            >
              {liked && (
                <span className="absolute -left-1 w-6 h-6 rounded-full border border-[#FF3B3B] pointer-events-none dx-ring" />
              )}
              <span>{liked ? "♥" : "♡"}</span>
              <span className="inline-block overflow-hidden h-[16px] leading-[16px]">
                <span key={likes} className={`inline-block ${liked ? "dx-roll" : ""}`}>{likes}</span>
              </span>
            </button>
            {spoiler && revealed && (
              <button
                onClick={() => setRevealed(false)}
                className="font-medium cursor-pointer underline underline-offset-4 hover:text-[#FF3B3B]"
              >
                Tutup spoiler
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   3. DexProgressBar — Velocity-Aware Scrubbing Telemetry
   ========================================================= */
export type DexProgressVariant = "hairline" | "segments" | "runner";

export function DexProgressBar({
  value = 64,
  variant = "runner",
  label = "Blue Lock · Ch. 372",
  className = "",
}: {
  value?: number;
  variant?: DexProgressVariant;
  label?: string;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const prevRef = useRef(pct);
  const [lean, setLean] = useState(0);

  useEffect(() => {
    const delta = pct - prevRef.current;
    prevRef.current = pct;
    if (delta === 0) return;
    setLean(Math.max(-18, Math.min(18, delta * 3)));
    const t = setTimeout(() => setLean(0), 170);
    return () => clearTimeout(t);
  }, [pct]);

  return (
    <div className={`w-full max-w-[440px] ${className}`}>
      <div className="flex items-baseline justify-between mb-3">
        <span className="text-[13px] font-bold tracking-[-0.01em] opacity-70">{label}</span>
        <span
          className="text-2xl font-black tracking-[-0.04em] tabular-nums"
          style={{ color: pct === 100 ? "#FFD63B" : "#FF3B3B" }}
        >
          {pct}%
        </span>
      </div>

      {variant === "hairline" && (
        <div className="w-full h-1.5 bg-current/15 overflow-hidden">
          <div
            className="h-full bg-[#FF3B3B]"
            style={{ width: `${pct}%`, transition: "width 0.14s cubic-bezier(0.22,1,0.36,1)" }}
          />
        </div>
      )}

      {variant === "segments" && (
        <div className="grid grid-cols-10 gap-1.5 h-3.5">
          {Array.from({ length: 10 }).map((_, i) => {
            const lit = pct >= (i + 1) * 10;
            return (
              <div
                key={i}
                style={{
                  transition: "background 0.18s cubic-bezier(0.22,1,0.36,1), transform 0.18s cubic-bezier(0.34,1.56,0.64,1)",
                  background: lit ? (pct === 100 ? "#FFD63B" : "#FF3B3B") : "rgba(128,128,136,0.2)",
                  transform: lit ? "scaleY(1)" : "scaleY(0.75)",
                }}
              />
            );
          })}
        </div>
      )}

      {variant === "runner" && (
        <div className="relative pt-10">
          <div className="w-full h-2 bg-current/15 overflow-hidden">
            <div
              className="h-full"
              style={{
                width: `${pct}%`,
                background: pct === 100 ? "#FFD63B" : "#FF3B3B",
                transition: "width 0.12s ease-out",
              }}
            />
          </div>
          <div
            className="absolute top-0"
            style={{
              left: `${Math.max(5, Math.min(95, pct))}%`,
              transform: `translateX(-50%) rotate(${lean}deg) scale(${pct === 100 ? 1.12 : 1})`,
              transition: "left 0.12s ease-out, transform 0.18s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <DexMascot
              bare
              size={32}
              expression={pct === 100 ? "wink" : "normal"}
              colorway={pct === 100 ? "yellow" : "cream"}
            />
          </div>
        </div>
      )}

      <div className="mt-3 flex justify-between font-mono text-[10px] tabular-nums opacity-35">
        <span>00</span><span>25</span><span>50</span><span>75</span><span>100</span>
      </div>
    </div>
  );
}

/* =========================================================
   4. DexModal — Choreographed Dialog w/ Reactive Mascot
   ========================================================= */
export function DexModal({
  open,
  title = "Gabung Discord DexKomik",
  description = "Notif rilis chapter baru, request komik, dan obrolan bareng pembaca lain.",
  confirmLabel = "Gabung",
  cancelLabel = "Nanti",
  tone = "cream",
  onConfirm,
  onClose,
}: {
  open: boolean;
  title?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: DexCardTone;
  onConfirm?: () => void;
  onClose?: () => void;
}) {
  const [mood, setMood] = useState<"normal" | "wink" | "confused">("normal");
  if (!open) return null;
  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/60" : "text-white/60";

  return (
    <div className="fixed inset-0 z-[9999] bg-black/70 flex items-center justify-center p-5">
      <style>{SHARED_MOTION_CSS}</style>
      <div className="relative w-full max-w-[400px] pt-9 dx-modal">
        <div className="absolute left-7 top-0 h-14 overflow-hidden flex items-end pointer-events-none">
          <div
            className="-mb-2.5"
            style={{
              transform: mood === "wink" ? "translateY(-4px) scale(1.04)" : mood === "confused" ? "translateY(4px)" : "translateY(0)",
              transition: "transform 0.26s cubic-bezier(0.34,1.56,0.64,1)",
            }}
          >
            <DexMascot
              bare
              colorway={isCream ? "crimson" : "cream"}
              size={52}
              tilt={mood === "confused" ? 10 : 6}
              expression={mood === "wink" ? "wink" : "normal"}
            />
          </div>
        </div>

        <div className={`${isCream ? "dx-paper" : "dx-carbon"} p-7 relative`}>
          <span className="absolute -top-2 -left-2 font-mono text-[11px] opacity-30 pointer-events-none">+</span>
          <span className="absolute -bottom-2 -right-2 font-mono text-[11px] opacity-30 pointer-events-none">+</span>

          <button
            onClick={onClose}
            aria-label="Tutup dialog"
            className={`absolute top-5 right-5 w-7 h-7 flex items-center justify-center text-lg leading-none cursor-pointer dx-tactile ${muted} hover:text-[#FF3B3B]`}
          >
            ×
          </button>

          <h3 className="text-[24px] font-black tracking-[-0.03em] leading-[1.12] pr-6 dx-slide" style={{ animationDelay: "0.06s" }}>
            {title}
          </h3>
          <p className={`mt-3 text-[13px] leading-relaxed dx-slide ${muted}`} style={{ animationDelay: "0.12s" }}>
            {description}
          </p>

          <div className="mt-6 flex items-center gap-3 dx-slide" style={{ animationDelay: "0.18s" }}>
            <button
              onMouseEnter={() => setMood("wink")}
              onMouseLeave={() => setMood("normal")}
              onClick={onConfirm}
              className="flex-1 py-2.5 px-5 bg-[#FF3B3B] text-[#F4F0E8] text-[13px] font-bold cursor-pointer dx-tactile hover:bg-[#0A0A0D]"
            >
              {confirmLabel}
            </button>
            <button
              onMouseEnter={() => setMood("confused")}
              onMouseLeave={() => setMood("normal")}
              onClick={onClose}
              className={`py-2.5 px-4 text-[13px] font-semibold cursor-pointer underline underline-offset-4 dx-tactile ${muted} hover:text-[#FF3B3B]`}
            >
              {cancelLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   5. DexRankList — Split Index w/ Gliding Cursor & Sparkline
   ========================================================= */
export interface DexRankItem {
  title: string;
  code: string;
  meta: string;
  bg: string;
  pct: string;
  sparkPath: string;
  trend?: "up" | "same";
}

const DEFAULT_RANK: DexRankItem[] = [
  { title: "Wind Breaker", code: "WIND", meta: "Manga · Ch. 240", bg: "#FFD63B", pct: "+24%", sparkPath: "M 0 38 L 28 32 L 56 35 L 84 22 L 112 18 L 140 8 L 168 4", trend: "up" },
  { title: "KAMUDO", code: "KMDO", meta: "Manga · Ch. 5.1", bg: "#FF3B3B", pct: "+41%", sparkPath: "M 0 42 L 28 36 L 56 28 L 84 26 L 112 14 L 140 12 L 168 6", trend: "up" },
  { title: "Blue Lock", code: "LOCK", meta: "Manga · Ch. 372", bg: "#F4F0E8", pct: "+3%", sparkPath: "M 0 22 L 28 18 L 56 24 L 84 20 L 112 18 L 140 22 L 168 18", trend: "same" },
  { title: "Hitoribocchi no Isekai", code: "ISEK", meta: "Manga · Ch. 343", bg: "#B8B2AA", pct: "+12%", sparkPath: "M 0 36 L 28 34 L 56 30 L 84 24 L 112 20 L 140 16 L 168 10", trend: "up" },
  { title: "Kanojo Okarishimasu", code: "KANO", meta: "Manga · Ch. 453", bg: "#E8DED0", pct: "+1%", sparkPath: "M 0 28 L 28 24 L 56 26 L 84 22 L 112 26 L 140 24 L 168 20", trend: "same" },
];

export function DexRankList({
  heading = "Terpopuler",
  items = DEFAULT_RANK,
  tone = "cream",
  onSelect,
  className = "",
}: {
  heading?: string;
  items?: DexRankItem[];
  tone?: DexCardTone;
  onSelect?: (item: DexRankItem, rank: number) => void;
  className?: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = items[activeIdx] ?? items[0];
  const isCream = tone === "cream";
  const glBg = isCream ? "#0A0A0D" : "#F4F0E8";
  const glFg = isCream ? "#F4F0E8" : "#0A0A0D";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";

  return (
    <div
      className={`w-full max-w-[660px] grid grid-cols-1 sm:grid-cols-[1.35fr_1fr] overflow-hidden ${
        isCream ? "dx-paper" : "dx-carbon"
      } ${className}`}
      style={{ borderTop: `3px solid ${isCream ? "#0A0A0D" : "#FF3B3B"}` }}
    >
      <style>{SHARED_MOTION_CSS}</style>
      <div className="p-5 sm:p-6">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-[24px] font-black tracking-[-0.04em] leading-none">{heading}</h3>
          <span className={`font-mono text-[10px] font-bold ${muted}`}>TOP 0{items.length}</span>
        </div>

        <div className="relative">
          <div
            className="absolute inset-x-0 left-0 h-[58px] pointer-events-none"
            style={{
              background: glBg,
              transform: `translateY(${activeIdx * 58}px)`,
              transition: "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
          {items.map((item, idx) => {
            const isSel = idx === activeIdx;
            return (
              <button
                key={item.title}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  setActiveIdx(idx);
                  onSelect?.(item, idx + 1);
                }}
                className="relative z-10 w-full h-[58px] px-3.5 flex items-center gap-3.5 text-left cursor-pointer transition-colors duration-200"
                style={{ color: isSel ? glFg : "inherit" }}
              >
                <span
                  className="text-xl font-black tracking-[-0.04em] tabular-nums w-7 shrink-0"
                  style={{
                    color: isSel ? "#FFD63B" : idx === 0 ? "#FF3B3B" : undefined,
                    opacity: isSel || idx === 0 ? 1 : 0.35,
                  }}
                >
                  0{idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-extrabold tracking-[-0.02em] truncate">{item.title}</div>
                  <div className="text-[11px] tabular-nums opacity-55">{item.meta}</div>
                </div>
                <span
                  className="text-xs font-black shrink-0"
                  style={{
                    color: item.trend === "up" ? (isSel ? "#FFD63B" : "#FF3B3B") : undefined,
                    opacity: item.trend === "up" ? 1 : 0.3,
                  }}
                >
                  {item.trend === "up" ? "↑" : "—"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="hidden sm:flex flex-col justify-between p-6 text-[#0A0A0D] relative overflow-hidden transition-colors duration-300"
        style={{ background: active.bg }}
      >
        <div className="absolute inset-0 dx-halftone opacity-60 pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] font-bold">
          <span>NO. 0{activeIdx + 1}</span>
          <span className="px-1.5 py-0.5 bg-[#0A0A0D] text-[#F4F0E8]">{active.pct}</span>
        </div>
        <div className="relative z-10 my-auto py-4">
          <div className="overflow-hidden">
            <div key={active.code} className="text-[62px] font-black tracking-[-0.07em] leading-[0.82] dx-roll">
              {active.code}
            </div>
          </div>
          <div className="mt-2 text-xs font-bold opacity-75 truncate">{active.title}</div>
        </div>
        <div className="relative z-10">
          <svg viewBox="0 0 168 46" className="w-full h-11 overflow-visible">
            <path
              key={active.sparkPath}
              d={active.sparkPath}
              fill="none"
              stroke="#0A0A0D"
              strokeWidth="2.5"
              strokeLinecap="square"
              className="dx-draw"
            />
          </svg>
          <div className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] opacity-55">
            Tren pembaca 7 hari
          </div>
        </div>
      </div>
    </div>
  );
}
