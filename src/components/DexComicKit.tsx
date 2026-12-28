"use client";

import { useState } from "react";
import { DexMascot } from "./DexMascot";
import { DexAvatar } from "./DexExtras";

/* =========================================================
   1. DexPollCard — Neo-Swiss Community Poll
   (Upgrades dexkomik.web.id's Polling Komunitas)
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
  onVote,
  className = "",
}: {
  question?: string;
  options?: DexPollOption[];
  onVote?: (optionId: string) => void;
  className?: string;
}) {
  const [items, setItems] = useState(options);
  const [votedId, setVotedId] = useState<string | null>(null);

  const total = items.reduce((acc, o) => acc + o.votes, 0) || 1;

  const castVote = (id: string) => {
    if (votedId === id) return;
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
    <div className={`w-full max-w-[420px] border border-white/15 bg-[#0A0A0D] text-[#F6F2EB] overflow-hidden ${className}`}>
      <div className="px-5 py-3 border-b border-white/15 flex items-center justify-between font-mono text-[11px] font-bold tracking-[0.14em]">
        <span className="text-[#FFD63B]">POLL · KOMUNITAS</span>
        <span className="text-white/45 tabular-nums">{total} VOTE</span>
      </div>

      <div className="p-5">
        <h3 className="text-base font-black tracking-tight leading-snug">{question}</h3>
        <div className="mt-4 space-y-2">
          {items.map((o) => {
            const pct = Math.round((o.votes / total) * 100);
            const isPicked = votedId === o.id;
            return (
              <button
                key={o.id}
                onClick={() => castVote(o.id)}
                className={`relative w-full text-left border overflow-hidden px-3.5 py-2.5 cursor-pointer transition-colors ${
                  isPicked ? "border-[#FF3B3B]" : "border-white/15 hover:border-white/40"
                }`}
              >
                {votedId && !isPicked && (
                  <span
                    className="absolute inset-y-0 left-0 transition-[width] duration-300 ease-out"
                    style={{ width: `${pct}%`, background: "rgba(246,242,235,0.12)" }}
                  />
                )}
                <span className="relative z-10 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-white/90">{o.label}</span>
                  {votedId && (
                    <span className="font-mono text-xs font-black tabular-nums text-white/60">
                      {pct}%
                    </span>
                  )}
                </span>
                {isPicked && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 z-20 px-3.5 py-2.5 flex items-center justify-between gap-3 bg-[#FF3B3B] text-[#0A0A0D] transition-[clip-path] duration-300 ease-out pointer-events-none"
                    style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
                  >
                    <span className="text-xs font-bold">{o.label}</span>
                    <span className="font-mono text-xs font-black tabular-nums">{pct}%</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {votedId && (
          <div className="mt-3.5 flex items-center gap-2 font-mono text-[11px] text-white/55">
            <DexMascot bare colorway="crimson" expression="wink" size={20} />
            <span>TERIMA KASIH SUDAH VOTE</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   2. DexCommentBox — Reader Comment with Spoiler Toggle
   ========================================================= */
export function DexCommentBox({
  author = "dexpie",
  chapter = "Ch. 372",
  time = "4m lalu",
  text = "Plot twist di panel terakhir gila banget, nggak nyangka akhirnya dia balik!",
  spoiler = true,
  initialLikes = 14,
  className = "",
}: {
  author?: string;
  chapter?: string;
  time?: string;
  text?: string;
  spoiler?: boolean;
  initialLikes?: number;
  className?: string;
}) {
  const [revealed, setRevealed] = useState(!spoiler);
  const [liked, setLiked] = useState(false);

  return (
    <div className={`w-full max-w-[440px] border border-white/15 bg-[#0A0A0D] text-[#F6F2EB] p-4 ${className}`}>
      <div className="flex items-start gap-3">
        <DexAvatar mood={liked ? "wink" : "cool"} palette="crimson" size={40} status="online" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs font-black tracking-tight truncate">@{author}</span>
              <span className="px-1.5 py-0.5 bg-[#FFD63B] text-[#0A0A0D] font-mono text-[10px] font-black shrink-0">
                {chapter}
              </span>
            </div>
            <span className="font-mono text-[10px] text-white/40 shrink-0">{time}</span>
          </div>

          <div className="mt-2.5">
            {revealed ? (
              <p className="text-xs text-white/85 leading-relaxed">{text}</p>
            ) : (
              <button
                onClick={() => setRevealed(true)}
                className="w-full py-2.5 px-3.5 border border-white/20 bg-[#14141A] text-left flex items-center justify-between cursor-pointer hover:border-[#FF3B3B] transition-colors"
              >
                <span className="font-mono text-[11px] font-black tracking-[0.12em] text-[#FF3B3B]">
                  SPOILER — BUKA
                </span>
                <span className="font-mono text-[11px] text-white/50">→</span>
              </button>
            )}
          </div>

          <div className="mt-3 flex items-center gap-4 font-mono text-[11px]">
            <button
              onClick={() => setLiked((l) => !l)}
              className={`font-bold cursor-pointer transition ${liked ? "text-[#FF3B3B]" : "text-white/50 hover:text-white"}`}
            >
              {liked ? "♥" : "♡"} {initialLikes + (liked ? 1 : 0)}
            </button>
            {spoiler && revealed && (
              <button
                onClick={() => setRevealed(false)}
                className="text-white/40 hover:text-white cursor-pointer"
              >
                SEMBUNYIKAN
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   3. DexProgressBar — Hairline / Segmented / Mascot Runner
   ========================================================= */
export type DexProgressVariant = "hairline" | "segments" | "runner";

export function DexProgressBar({
  value = 64,
  variant = "runner",
  label = "PROGRES BACA",
  className = "",
}: {
  value?: number;
  variant?: DexProgressVariant;
  label?: string;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className={`w-full max-w-[420px] ${className}`}>
      <div className="flex items-center justify-between font-mono text-[11px] font-bold tracking-[0.14em] mb-2">
        <span className="opacity-60">{label}</span>
        <span className="tabular-nums text-[#FF3B3B]">{pct}%</span>
      </div>

      {variant === "hairline" && (
        <div className="w-full h-1.5 bg-white/15 overflow-hidden">
          <div className="h-full bg-[#FF3B3B] transition-[width] duration-150" style={{ width: `${pct}%` }} />
        </div>
      )}

      {variant === "segments" && (
        <div className="grid grid-cols-10 gap-1 h-3">
          {Array.from({ length: 10 }).map((_, i) => {
            const lit = pct >= (i + 1) * 10;
            return (
              <div
                key={i}
                className="transition-colors duration-150"
                style={{ background: lit ? (pct === 100 ? "#FFD63B" : "#FF3B3B") : "rgba(246,242,235,0.14)" }}
              />
            );
          })}
        </div>
      )}

      {variant === "runner" && (
        <div className="relative pt-8">
          <div className="w-full h-2 bg-white/15 overflow-hidden">
            <div className="h-full bg-[#FF3B3B] transition-[width] duration-150" style={{ width: `${pct}%` }} />
          </div>
          <div
            className="absolute top-0 -translate-x-1/2 transition-[left] duration-150"
            style={{ left: `${Math.max(5, Math.min(95, pct))}%` }}
          >
            <DexMascot
              bare
              size={28}
              expression={pct === 100 ? "wink" : "normal"}
              colorway={pct === 100 ? "yellow" : "cream"}
            />
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   4. DexModal — Crisp Zero-Blur Neo-Swiss Dialog
   ========================================================= */
export function DexModal({
  open,
  title = "Join Discord DexKomik",
  description = "Dapatkan notif rilis chapter baru, request komik, dan ngobrol bareng pembaca lain.",
  confirmLabel = "Join Sekarang →",
  cancelLabel = "Nanti",
  onConfirm,
  onClose,
}: {
  open: boolean;
  title?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  onClose?: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/75 flex items-center justify-center p-5">
      <div className="relative w-full max-w-[380px] pt-8">
        <div className="absolute left-6 top-0 h-10 overflow-hidden flex items-end pointer-events-none">
          <div className="-mb-3">
            <DexMascot bare colorway="crimson" size={48} tilt={6} />
          </div>
        </div>
        <div className="bg-[#0A0A0D] text-[#F6F2EB] border border-white/25 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/15 font-mono text-[10px] font-bold tracking-[0.16em]">
            <span className="text-[#FF3B3B]">DEXKOMIK · DIALOG</span>
            <button onClick={onClose} className="text-white/50 hover:text-white cursor-pointer">
              ESC
            </button>
          </div>
          <div className="p-5">
            <h3 className="text-xl font-black tracking-tight">{title}</h3>
            <p className="mt-2 text-xs text-white/65 leading-relaxed">{description}</p>
            <div className="mt-5 grid grid-cols-[1fr_1.6fr] gap-2">
              <button
                onClick={onClose}
                className="py-2.5 border border-white/20 text-xs font-bold uppercase tracking-[0.12em] cursor-pointer hover:border-white"
              >
                {cancelLabel}
              </button>
              <button
                onClick={onConfirm}
                className="py-2.5 bg-[#FF3B3B] text-[#0A0A0D] text-xs font-black uppercase tracking-[0.12em] cursor-pointer hover:opacity-90"
              >
                {confirmLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   5. DexRankList — Swiss Leaderboard (Komik Terpopuler)
   ========================================================= */
export interface DexRankItem {
  title: string;
  meta: string;
  trend?: "up" | "same";
}

const DEFAULT_RANK: DexRankItem[] = [
  { title: "Wind Breaker", meta: "Manga · Ch. 240", trend: "up" },
  { title: "KAMUDO", meta: "Manga · Ch. 5.1", trend: "up" },
  { title: "Blue Lock", meta: "Manga · Ch. 372", trend: "same" },
  { title: "Hitoribocchi no Isekai", meta: "Manga · Ch. 343", trend: "up" },
  { title: "Kanojo Okarishimasu", meta: "Manga · Ch. 453", trend: "same" },
];

export function DexRankList({
  heading = "KOMIK TERPOPULER",
  items = DEFAULT_RANK,
  onSelect,
  className = "",
}: {
  heading?: string;
  items?: DexRankItem[];
  onSelect?: (item: DexRankItem, rank: number) => void;
  className?: string;
}) {
  return (
    <div className={`w-full max-w-[380px] border border-white/15 bg-[#0A0A0D] text-[#F6F2EB] overflow-hidden ${className}`}>
      <div className="px-4 py-3 border-b border-white/15 flex items-center justify-between">
        <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#FF3B3B]">
          {heading}
        </span>
        <span className="font-mono text-[10px] text-white/40">TOP {items.length}</span>
      </div>
      <div className="divide-y divide-white/10">
        {items.map((item, idx) => {
          const isFirst = idx === 0;
          return (
            <button
              key={item.title}
              onClick={() => onSelect?.(item, idx + 1)}
              className="w-full px-4 py-3 flex items-center gap-4 text-left hover:bg-white/5 transition-all group cursor-pointer"
            >
              <span
                className={[
                  "font-mono text-2xl font-black tracking-tighter tabular-nums w-8 shrink-0",
                  isFirst ? "text-[#FF3B3B]" : "text-white/35 group-hover:text-white",
                ].join(" ")}
              >
                0{idx + 1}
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-black tracking-tight truncate group-hover:translate-x-1 transition-transform">
                  {item.title}
                </div>
                <div className="font-mono text-[10px] text-white/45 mt-0.5">{item.meta}</div>
              </div>
              <span className={`font-mono text-xs font-bold ${item.trend === "up" ? "text-[#FFD63B]" : "text-white/25"}`}>
                {item.trend === "up" ? "▲" : "—"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
