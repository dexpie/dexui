"use client";

import { useState } from "react";
import { DexMascot } from "./DexMascot";
import { DexAvatar } from "./DexExtras";

export type DexCardTone = "cream" | "dark";

/* =========================================================
   1. DexPollCard — Editorial Neo-Swiss Poll
   No wireframe boxes, no mono kicker strip, no bar slicing text.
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
  onVote,
  className = "",
}: {
  question?: string;
  options?: DexPollOption[];
  tone?: DexCardTone;
  onVote?: (optionId: string) => void;
  className?: string;
}) {
  const [items, setItems] = useState(options);
  const [votedId, setVotedId] = useState<string | null>(null);

  const total = items.reduce((acc, o) => acc + o.votes, 0) || 1;
  const isCream = tone === "cream";
  const surface = isCream ? "bg-[#F6F2EB] text-[#0A0A0D]" : "bg-[#111116] text-[#F6F2EB]";
  const rule = isCream ? "border-[#0A0A0D]/15" : "border-white/15";
  const topRule = isCream ? "border-[#0A0A0D]" : "border-[#FF3B3B]";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";
  const barTrack = isCream ? "rgba(10,10,13,0.1)" : "rgba(246,242,235,0.12)";
  const barOther = isCream ? "rgba(10,10,13,0.28)" : "rgba(246,242,235,0.3)";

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
    <div className={`w-full max-w-[420px] ${surface} border-t-[3px] ${topRule} p-6 sm:p-7 ${className}`}>
      <h3 className="text-[22px] font-black tracking-[-0.03em] leading-[1.15]">
        {question}
      </h3>

      <div className={`mt-6 border-b ${rule}`}>
        {items.map((o) => {
          const pct = Math.round((o.votes / total) * 100);
          const isPicked = votedId === o.id;
          return (
            <button
              key={o.id}
              onClick={() => castVote(o.id)}
              className={`w-full text-left border-t ${rule} py-3.5 cursor-pointer group transition-colors`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  {!votedId ? (
                    <span
                      className={`w-3.5 h-3.5 shrink-0 border-[1.5px] ${
                        isCream ? "border-[#0A0A0D]/50" : "border-white/50"
                      } group-hover:border-[#FF3B3B] group-hover:bg-[#FF3B3B] transition-colors`}
                    />
                  ) : (
                    <span
                      className="w-2.5 h-2.5 shrink-0 transition-colors"
                      style={{
                        background: isPicked
                          ? "#FF3B3B"
                          : isCream
                            ? "rgba(10,10,13,0.18)"
                            : "rgba(246,242,235,0.2)",
                      }}
                    />
                  )}
                  <span
                    className={`text-[13px] leading-snug ${
                      isPicked ? "font-black" : "font-semibold"
                    }`}
                  >
                    {o.label}
                  </span>
                </div>
                {votedId && (
                  <span
                    className={`text-[15px] font-black tabular-nums tracking-tight shrink-0 ${
                      isPicked ? "text-[#FF3B3B]" : muted
                    }`}
                  >
                    {pct}%
                  </span>
                )}
              </div>

              {votedId && (
                <div
                  className="mt-2.5 h-[6px] w-full overflow-hidden"
                  style={{ background: barTrack }}
                >
                  <div
                    className="h-full transition-[width] duration-300 ease-out"
                    style={{
                      width: `${pct}%`,
                      background: isPicked ? "#FF3B3B" : barOther,
                    }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className={`mt-4 flex items-center justify-between text-xs ${muted}`}>
        <span className="tabular-nums font-medium">{total} suara</span>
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
          <span>Pilih satu</span>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   2. DexCommentBox — Open Editorial Reader Comment
   Redaction-tape spoiler curtain on solid cream/dark paper.
   ========================================================= */
export function DexCommentBox({
  author = "dexpie",
  chapter = "Ch. 372",
  time = "4m",
  text = "Plot twist di panel terakhir gila banget, nggak nyangka akhirnya dia balik!",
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
  const surface = isCream ? "bg-[#F6F2EB] text-[#0A0A0D]" : "bg-[#111116] text-[#F6F2EB]";
  const topRule = isCream ? "border-[#0A0A0D]" : "border-white/25";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";
  const chip = isCream ? "bg-[#0A0A0D] text-[#F6F2EB]" : "bg-[#FFD63B] text-[#0A0A0D]";
  const redact = isCream ? "bg-[#0A0A0D] text-[#F6F2EB]" : "bg-[#F6F2EB] text-[#0A0A0D]";

  return (
    <div className={`w-full max-w-[440px] ${surface} border-t-[2px] ${topRule} p-5 sm:p-6 ${className}`}>
      <div className="flex items-start gap-3.5">
        <DexAvatar mood={liked ? "wink" : "cool"} palette="crimson" size={40} status="online" />
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[14px] font-black tracking-[-0.02em] truncate">
                @{author}
              </span>
              <span className={`px-1.5 py-0.5 text-[10px] font-bold tabular-nums shrink-0 ${chip}`}>
                {chapter}
              </span>
            </div>
            <span className={`text-[11px] tabular-nums shrink-0 ${muted}`}>{time}</span>
          </div>

          <div className="mt-3">
            {revealed ? (
              <p className="text-[13px] leading-relaxed font-medium">{text}</p>
            ) : (
              <button
                onClick={() => setRevealed(true)}
                className={`w-full py-2.5 px-3.5 flex items-center justify-between text-xs font-bold cursor-pointer hover:bg-[#FF3B3B] hover:text-[#F6F2EB] transition-colors ${redact}`}
              >
                <span>Spoiler</span>
                <span className="underline underline-offset-2 font-semibold">Tampilkan</span>
              </button>
            )}
          </div>

          <div className={`mt-3.5 flex items-center gap-5 text-xs ${muted}`}>
            <button
              onClick={() => setLiked((l) => !l)}
              className={`font-bold tabular-nums cursor-pointer transition-colors ${
                liked ? "text-[#FF3B3B]" : "hover:text-[#FF3B3B]"
              }`}
            >
              {liked ? "♥" : "♡"} {initialLikes + (liked ? 1 : 0)}
            </button>
            {spoiler && revealed && (
              <button
                onClick={() => setRevealed(false)}
                className="font-medium cursor-pointer underline underline-offset-4 hover:text-[#FF3B3B]"
              >
                Sembunyikan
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
  label = "Progres baca",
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
      <div className="flex items-baseline justify-between mb-2.5">
        <span className="text-[13px] font-bold tracking-[-0.01em] opacity-70">{label}</span>
        <span className="text-xl font-black tracking-tight tabular-nums text-[#FF3B3B]">{pct}%</span>
      </div>

      {variant === "hairline" && (
        <div className="w-full h-1.5 bg-current/15 overflow-hidden">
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
                style={{ background: lit ? (pct === 100 ? "#FFD63B" : "#FF3B3B") : "rgba(128,128,136,0.22)" }}
              />
            );
          })}
        </div>
      )}

      {variant === "runner" && (
        <div className="relative pt-8">
          <div className="w-full h-2 bg-current/15 overflow-hidden">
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
   4. DexModal — Bold Flat Swiss Dialog (No Chrome Bar Slop)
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
  if (!open) return null;
  const isCream = tone === "cream";
  const surface = isCream ? "bg-[#F6F2EB] text-[#0A0A0D]" : "bg-[#111116] text-[#F6F2EB]";
  const muted = isCream ? "text-[#0A0A0D]/65" : "text-white/65";

  return (
    <div className="fixed inset-0 z-[9999] bg-black/70 flex items-center justify-center p-5">
      <div className="relative w-full max-w-[390px] pt-8">
        <div className="absolute left-7 top-0 h-10 overflow-hidden flex items-end pointer-events-none">
          <div className="-mb-3">
            <DexMascot bare colorway={isCream ? "crimson" : "cream"} size={48} tilt={6} />
          </div>
        </div>

        <div className={`${surface} p-7 relative`}>
          <button
            onClick={onClose}
            aria-label="Tutup dialog"
            className={`absolute top-5 right-5 w-7 h-7 flex items-center justify-center text-lg leading-none cursor-pointer ${muted} hover:text-[#FF3B3B]`}
          >
            ×
          </button>

          <h3 className="text-[24px] font-black tracking-[-0.03em] leading-[1.12] pr-6">
            {title}
          </h3>
          <p className={`mt-3 text-[13px] leading-relaxed ${muted}`}>
            {description}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={onConfirm}
              className="flex-1 py-2.5 px-5 bg-[#FF3B3B] text-[#F6F2EB] text-[13px] font-bold cursor-pointer hover:bg-[#0A0A0D] transition-colors"
            >
              {confirmLabel}
            </button>
            <button
              onClick={onClose}
              className={`py-2.5 px-4 text-[13px] font-semibold cursor-pointer underline underline-offset-4 ${muted} hover:text-[#FF3B3B]`}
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
   5. DexRankList — Swiss Editorial Chart (Komik Terpopuler)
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
  const [selected, setSelected] = useState<string>(items[0]?.title ?? "");
  const isCream = tone === "cream";
  const surface = isCream ? "bg-[#F6F2EB] text-[#0A0A0D]" : "bg-[#111116] text-[#F6F2EB]";
  const topRule = isCream ? "border-[#0A0A0D]" : "border-[#FF3B3B]";
  const rowRule = isCream ? "border-[#0A0A0D]/15" : "border-white/15";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";

  return (
    <div className={`w-full max-w-[400px] ${surface} border-t-[3px] ${topRule} ${className}`}>
      <div className="px-6 pt-5 pb-4 flex items-baseline justify-between">
        <h3 className="text-[26px] font-black tracking-[-0.04em] leading-none">{heading}</h3>
        <span className={`text-xs font-semibold tabular-nums ${muted}`}>Top {items.length}</span>
      </div>

      <div className={`border-t ${rowRule}`}>
        {items.map((item, idx) => {
          const isFirst = idx === 0;
          const isSel = selected === item.title;
          return (
            <button
              key={item.title}
              onClick={() => {
                setSelected(item.title);
                onSelect?.(item, idx + 1);
              }}
              className={`w-full px-6 py-3.5 flex items-center gap-4 text-left border-b ${rowRule} cursor-pointer transition-colors ${
                isSel
                  ? isCream
                    ? "bg-[#0A0A0D] text-[#F6F2EB]"
                    : "bg-[#F6F2EB] text-[#0A0A0D]"
                  : isCream
                    ? "hover:bg-[#0A0A0D]/5"
                    : "hover:bg-white/5"
              }`}
            >
              <span
                className={`text-2xl font-black tracking-[-0.04em] tabular-nums w-8 shrink-0 ${
                  isSel
                    ? "text-[#FFD63B]"
                    : isFirst
                      ? "text-[#FF3B3B]"
                      : muted
                }`}
              >
                0{idx + 1}
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-[14px] font-extrabold tracking-[-0.02em] truncate">
                  {item.title}
                </div>
                <div className={`text-[11px] tabular-nums mt-0.5 ${isSel ? "opacity-60" : muted}`}>
                  {item.meta}
                </div>
              </div>
              <span
                className={`text-sm font-black shrink-0 ${
                  item.trend === "up"
                    ? isSel
                      ? "text-[#FFD63B]"
                      : "text-[#FF3B3B]"
                    : isSel
                      ? "opacity-35"
                      : "opacity-25"
                }`}
              >
                {item.trend === "up" ? "↑" : "—"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
