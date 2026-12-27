"use client";

import { useEffect, useState } from "react";

export type DexLoaderVariant = "peek" | "flip" | "sleepy" | "hop";

interface DexKomikLoaderProps {
  /** Tampilkan / sembunyikan loader (untuk mode overlay) */
  isLoading?: boolean;
  /** Pilihan animasi ikon lucu & clean: 'peek' | 'flip' | 'sleepy' | 'hop' */
  variant?: DexLoaderVariant;
  /** Ukuran ikon dalam pixel (default 104 untuk splash, bisa 36-48 untuk inline) */
  size?: number;
  /** Tampilkan teks DexKomik kecil di bawah ikon */
  showLabel?: boolean;
  /** True = full-screen overlay, False = inline spinner/section loader */
  fullscreen?: boolean;
  className?: string;
}

const FLIP_STATES = [
  { box: "#FF3B3B", body: "#110909", eye: "#F6F2EB", rot: 8, wink: false },
  { box: "#141418", body: "#F6F2EB", eye: "#0A0A0D", rot: -8, wink: true },
  { box: "#F6F2EB", body: "#FF3B3B", eye: "#110909", rot: 8, wink: false },
];

export default function DexKomikLoader({
  isLoading = true,
  variant = "peek",
  size = 104,
  showLabel = true,
  fullscreen = true,
  className = "",
}: DexKomikLoaderProps) {
  const [visible, setVisible] = useState(isLoading);
  const [fading, setFading] = useState(false);
  const [flipIdx, setFlipIdx] = useState(0);

  useEffect(() => {
    if (isLoading) {
      setVisible(true);
      setFading(false);
      return;
    }
    setFading(true);
    const t = setTimeout(() => setVisible(false), 260);
    return () => clearTimeout(t);
  }, [isLoading]);

  useEffect(() => {
    if (!visible || variant !== "flip") return;
    const t = setInterval(() => {
      setFlipIdx((i) => (i + 1) % FLIP_STATES.length);
    }, 620);
    return () => clearInterval(t);
  }, [visible, variant]);

  if (!visible) return null;

  const flip = FLIP_STATES[flipIdx];
  const radius = Math.round(size * 0.26);
  const iconW = Math.round(size * 0.63);
  const iconH = Math.round(size * 0.7);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat DexKomik"
      className={[
        fullscreen
          ? "fixed inset-0 z-[9999] bg-[#0A0A0D]"
          : "inline-flex bg-transparent",
        "flex flex-col items-center justify-center select-none transition-opacity duration-250",
        fading ? "opacity-0 pointer-events-none" : "opacity-100",
        className,
      ].join(" ")}
    >
      <style>{`
        @keyframes dki-hop {
          0%, 100% { transform: translateY(0) scale(1, 1) rotate(0deg); }
          14%      { transform: translateY(5px) scale(1.07, 0.91) rotate(-2deg); }
          34%      { transform: translateY(-16px) scale(0.94, 1.08) rotate(3deg); }
          52%      { transform: translateY(0) scale(1.06, 0.93) rotate(-1deg); }
          66%      { transform: translateY(-5px) scale(0.98, 1.02) rotate(0deg); }
        }
        @keyframes dki-box-breath {
          0%, 100% { transform: scale(1) rotate(0deg); }
          14%      { transform: scale(1.04, 0.96) rotate(-1.5deg); }
          36%      { transform: scale(0.98, 1.03) rotate(1.5deg); }
          54%      { transform: scale(1.02, 0.98) rotate(0deg); }
        }
        @keyframes dki-blink {
          0%, 24%, 28%, 68%, 72%, 76%, 80%, 100% { transform: scaleY(1); }
          26%, 70%, 78%                          { transform: scaleY(0.12); }
        }
        @keyframes dki-peek {
          0%, 18%, 100% { transform: translate(0px, 0px); }
          30%, 44%      { transform: translate(-5px, -2px); }
          56%, 72%      { transform: translate(5px, -1px); }
          84%, 92%      { transform: translate(0px, 2px); }
        }
        @keyframes dki-ear {
          0%, 58%, 68%, 100% { transform: rotate(0deg); }
          61%                { transform: rotate(-11deg); }
          65%                { transform: rotate(4deg); }
        }
        @keyframes dki-rock {
          0%, 100% { transform: rotate(-9deg) translateY(0); }
          50%      { transform: rotate(9deg) translateY(-5px); }
        }
        @keyframes dki-lid {
          0%, 35%, 100% { transform: scaleY(0.45); }
          48%, 62%      { transform: scaleY(0.12); }
          78%, 88%      { transform: scaleY(0.92); }
        }
        @keyframes dki-flip-pop {
          0%   { transform: scale(0.84) rotate(-8deg); }
          60%  { transform: scale(1.08) rotate(3deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        @keyframes dki-shadow {
          0%, 100% { transform: scaleX(1); opacity: 0.28; }
          34%      { transform: scaleX(0.68); opacity: 0.14; }
          52%      { transform: scaleX(1.08); opacity: 0.32; }
        }
        @keyframes dki-dot {
          0%, 100% { opacity: 0.25; transform: translateY(0); }
          50%      { opacity: 1; transform: translateY(-2px); }
        }
        .dki-hop { animation: dki-hop 1.45s cubic-bezier(.36,0,.2,1) infinite; }
        .dki-box { animation: dki-box-breath 1.85s cubic-bezier(.36,0,.2,1) infinite; }
        .dki-blink { transform-box: fill-box; transform-origin: center; animation: dki-blink 2.8s ease-in-out infinite; }
        .dki-peek { animation: dki-peek 2.8s cubic-bezier(.45,0,.25,1) infinite; }
        .dki-ear { transform-origin: 22px -34px; animation: dki-ear 2.8s ease-in-out infinite; }
        .dki-rock { animation: dki-rock 2.2s ease-in-out infinite; }
        .dki-lid { transform-box: fill-box; transform-origin: center; animation: dki-lid 2.6s ease-in-out infinite; }
        .dki-flip-pop { animation: dki-flip-pop 0.32s cubic-bezier(.22,1,.36,1) both; }
        .dki-shadow { animation: dki-shadow 1.45s cubic-bezier(.36,0,.2,1) infinite; }
        .dki-d1 { animation: dki-dot 1.1s ease-in-out infinite; }
        .dki-d2 { animation: dki-dot 1.1s ease-in-out .18s infinite; }
        .dki-d3 { animation: dki-dot 1.1s ease-in-out .36s infinite; }
        @media (prefers-reduced-motion: reduce) {
          .dki-hop,.dki-box,.dki-blink,.dki-peek,.dki-ear,.dki-rock,.dki-lid,.dki-flip-pop,.dki-shadow,.dki-d1,.dki-d2,.dki-d3 {
            animation: none !important;
          }
        }
      `}</style>

      {variant === "peek" && (
        <div
          className="dki-box flex items-center justify-center bg-[#FF3B3B] shadow-[0_22px_54px_rgba(255,59,59,0.28)]"
          style={{ width: size, height: size, borderRadius: radius }}
        >
          <svg viewBox="-65 -72 130 144" width={iconW} height={iconH} aria-hidden="true">
            <g transform="rotate(8)">
              <path d="M -29 -32 L -25 -54 L -8 -38 Z" fill="#110909" />
              <g className="dki-ear">
                <path d="M 29 -32 L 25 -54 L 8 -38 Z" fill="#110909" />
              </g>
              <rect x="-32" y="-42" width="64" height="88" rx="18" ry="18" fill="#110909" />
              <g className="dki-peek">
                <g className="dki-blink">
                  <rect x="-15" y="-22" width="9" height="17" rx="4.5" fill="#F6F2EB" />
                  <rect x="6" y="-22" width="9" height="17" rx="4.5" fill="#F6F2EB" />
                </g>
              </g>
            </g>
          </svg>
        </div>
      )}

      {variant === "flip" && (
        <div
          key={flipIdx}
          className="dki-flip-pop flex items-center justify-center"
          style={{
            width: size,
            height: size,
            borderRadius: radius,
            background: flip.box,
            boxShadow:
              flip.box === "#141418"
                ? "0 18px 40px rgba(0,0,0,0.4)"
                : "0 18px 42px rgba(255,59,59,0.24)",
          }}
        >
          <svg viewBox="-65 -72 130 144" width={iconW} height={iconH} aria-hidden="true">
            <g transform={`rotate(${flip.rot})`}>
              <path d="M -29 -32 L -25 -54 L -8 -38 Z" fill={flip.body} />
              <path d="M 29 -32 L 25 -54 L 8 -38 Z" fill={flip.body} />
              <rect x="-32" y="-42" width="64" height="88" rx="18" ry="18" fill={flip.body} />
              <rect x="-15" y="-22" width="9" height="17" rx="4.5" fill={flip.eye} />
              <rect
                x="6"
                y={flip.wink ? -16 : -22}
                width="9"
                height={flip.wink ? 5 : 17}
                rx="4.5"
                fill={flip.eye}
              />
            </g>
          </svg>
        </div>
      )}

      {variant === "sleepy" && (
        <div className="dki-rock">
          <div
            className="flex items-center justify-center bg-[#FF3B3B] shadow-[0_22px_54px_rgba(255,59,59,0.28)]"
            style={{ width: size, height: size, borderRadius: radius }}
          >
            <svg viewBox="-65 -72 130 144" width={iconW} height={iconH} aria-hidden="true">
              <g transform="rotate(6)">
                <path d="M -29 -32 L -25 -54 L -8 -38 Z" fill="#110909" />
                <path d="M 29 -32 L 25 -54 L 8 -38 Z" fill="#110909" />
                <rect x="-32" y="-42" width="64" height="88" rx="18" ry="18" fill="#110909" />
                <g className="dki-lid">
                  <rect x="-16" y="-21" width="11" height="16" rx="5.5" fill="#F6F2EB" />
                  <rect x="5" y="-21" width="11" height="16" rx="5.5" fill="#F6F2EB" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      )}

      {variant === "hop" && (
        <div className="flex flex-col items-center">
          <div className="dki-hop">
            <svg
              viewBox="-65 -72 130 144"
              width={Math.round(size * 0.8)}
              height={Math.round(size * 0.88)}
              aria-hidden="true"
            >
              <g transform="rotate(8)">
                <path d="M -29 -32 L -25 -54 L -8 -38 Z" fill="#F6F2EB" />
                <g className="dki-ear">
                  <path d="M 29 -32 L 25 -54 L 8 -38 Z" fill="#F6F2EB" />
                </g>
                <rect x="-32" y="-42" width="64" height="88" rx="18" ry="18" fill="#F6F2EB" />
                <g className="dki-blink">
                  <rect x="-15" y="-22" width="9" height="17" rx="4.5" fill="#0A0A0D" />
                  <rect x="6" y="-22" width="9" height="17" rx="4.5" fill="#0A0A0D" />
                </g>
              </g>
            </svg>
          </div>
          <div
            className="dki-shadow rounded-full bg-black -mt-1"
            style={{ width: Math.round(size * 0.52), height: Math.max(6, Math.round(size * 0.09)) }}
          />
        </div>
      )}

      {showLabel && (
        <div className="mt-6 flex items-center text-sm font-black tracking-tight text-white">
          <span>Dex</span>
          <span className="text-[#FF3B3B]">Komik</span>
          <span className="ml-1.5 inline-flex items-center gap-0.5 text-white/70">
            <span className="dki-d1 h-1 w-1 rounded-full bg-current" />
            <span className="dki-d2 h-1 w-1 rounded-full bg-current" />
            <span className="dki-d3 h-1 w-1 rounded-full bg-current" />
          </span>
        </div>
      )}
    </div>
  );
}
