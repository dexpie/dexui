"use client";

import { useEffect, useRef, useState } from "react";
import { DexMascot } from "./DexMascot";
import type { DexCardTone } from "./DexComicKit";

const AUTH_CSS = `
  .da-paper { background:#F4F0E8; color:#0A0A0D; background-image:radial-gradient(rgba(10,10,13,.055) 1px,transparent 0); background-size:7px 7px; }
  .da-carbon { background:#111116; color:#F4F0E8; box-shadow:inset 0 1px 0 rgba(255,255,255,.075),0 0 0 1px rgba(255,255,255,.08); }
  @keyframes da-shake { 0%,100%{transform:translateX(0)} 18%{transform:translateX(-8px)} 36%{transform:translateX(7px)} 54%{transform:translateX(-5px)} 72%{transform:translateX(3px)} }
  @keyframes da-card-in { from{opacity:0;transform:translateY(22px) scale(.95) rotate(-1deg)} to{opacity:1;transform:translateY(0) scale(1) rotate(0)} }
  @keyframes da-enter { from{opacity:0;transform:translateY(14px) scale(.97)} to{opacity:1;transform:translateY(0) scale(1)} }
  @keyframes da-pop { 0%{transform:scale(.8);opacity:0} 55%{transform:scale(1.09);opacity:1} 100%{transform:scale(1);opacity:1} }
  @keyframes da-hop { 0%{transform:translateY(0) scale(1)} 35%{transform:translateY(-12px) scale(1.08) rotate(-5deg)} 68%{transform:translateY(2px) scale(.96) rotate(2deg)} 100%{transform:translateY(0) scale(1) rotate(0)} }
  @keyframes da-breath { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-3px) scale(1.02)} }
  @keyframes da-slide { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  @keyframes da-roll { from{opacity:0;transform:translateY(115%)} to{opacity:1;transform:translateY(0)} }
  @keyframes da-stamp { 0%{opacity:0;transform:scale(1.9) rotate(-18deg)} 60%{opacity:1;transform:scale(.94) rotate(-3deg)} 100%{opacity:1;transform:scale(1) rotate(-5deg)} }
  @keyframes da-ring { 0%{transform:scale(.82);opacity:.9} 100%{transform:scale(1.65);opacity:0} }
  @keyframes da-spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
  @keyframes da-spin-slow { from{transform:rotate(0)} to{transform:rotate(360deg)} }
  @keyframes da-check-draw { from{stroke-dashoffset:34} to{stroke-dashoffset:0} }
  @keyframes da-slot-flip { 0%{transform:perspective(220px) rotateX(-68deg) scale(.82)} 60%{transform:perspective(220px) rotateX(10deg) scale(1.1)} 100%{transform:perspective(220px) rotateX(0) scale(1)} }
  @keyframes da-wave-gold { 0%{transform:translateY(0) scale(1)} 40%{transform:translateY(-8px) scale(1.14) rotate(-4deg)} 75%{transform:translateY(2px) scale(.98)} 100%{transform:translateY(0) scale(1) rotate(0)} }
  @keyframes da-domino-shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-6px) rotate(-4deg)} 50%{transform:translateX(6px) rotate(4deg)} 75%{transform:translateX(-3px)} }
  @keyframes da-plane-fly { 0%{transform:translate(0,0) scale(1) rotate(0);opacity:1} 30%{transform:translate(-6px,5px) scale(.95) rotate(-8deg);opacity:1} 100%{transform:translate(38px,-34px) scale(.45) rotate(12deg);opacity:0} }
  @keyframes da-confetti { 0%{transform:translate(0,0) scale(1) rotate(0);opacity:1} 55%{opacity:1} 100%{transform:translate(var(--cx),var(--cy)) scale(.35) rotate(var(--cr));opacity:0} }
  @keyframes da-sheen { 0%{transform:translateX(-140%) skewX(-22deg)} 100%{transform:translateX(260%) skewX(-22deg)} }
  @keyframes da-seg-pop { 0%{transform:scaleY(.35) scaleX(.7)} 60%{transform:scaleY(1.45) scaleX(1.04)} 100%{transform:scaleY(1) scaleX(1)} }
  @keyframes da-caret { 0%,45%{opacity:1} 55%,100%{opacity:0} }
  @keyframes da-scan { 0%{transform:translateX(-100%)} 100%{transform:translateX(260%)} }
  @keyframes da-radar { 0%{transform:scale(.9);opacity:.55} 100%{transform:scale(1.65);opacity:0} }

  .da-shake { animation:da-shake .4s cubic-bezier(.36,.07,.19,.97); }
  .da-card-in { animation:da-card-in .52s cubic-bezier(.22,1,.36,1) both; }
  .da-enter { animation:da-enter .46s cubic-bezier(.22,1,.36,1) var(--d,0ms) both; }
  .da-pop { animation:da-pop .38s cubic-bezier(.34,1.56,.64,1) both; }
  .da-hop { animation:da-hop .52s cubic-bezier(.34,1.56,.64,1); }
  .da-breath { animation:da-breath 2.6s ease-in-out infinite; }
  .da-slide { animation:da-slide .34s cubic-bezier(.22,1,.36,1) both; }
  .da-roll { animation:da-roll .28s cubic-bezier(.22,1,.36,1) both; }
  .da-stamp { animation:da-stamp .4s cubic-bezier(.34,1.56,.64,1) both; }
  .da-ring { animation:da-ring .68s cubic-bezier(.22,1,.36,1) forwards; }
  .da-spin { animation:da-spin .75s linear infinite; }
  .da-spin-slow { animation:da-spin-slow 11s linear infinite; }
  .da-check-draw { stroke-dasharray:34; stroke-dashoffset:34; animation:da-check-draw .44s cubic-bezier(.22,1,.36,1) .08s forwards; }
  .da-slot-flip { animation:da-slot-flip .34s cubic-bezier(.34,1.56,.64,1) both; }
  .da-wave-gold { animation:da-wave-gold .48s cubic-bezier(.34,1.56,.64,1) var(--d,0ms) both; }
  .da-domino-shake { animation:da-domino-shake .36s cubic-bezier(.36,.07,.19,.97) var(--d,0ms) both; }
  .da-plane-fly { animation:da-plane-fly .56s cubic-bezier(.22,1,.36,1) forwards; }
  .da-confetti { animation:da-confetti .76s cubic-bezier(.22,1,.36,1) forwards; }
  .da-seg-pop { animation:da-seg-pop .32s cubic-bezier(.34,1.56,.64,1) both; }
  .da-caret { animation:da-caret .95s steps(1) infinite; }
  .da-scan { animation:da-scan 1.15s cubic-bezier(.4,0,.2,1) infinite; }
  .da-radar { animation:da-radar 1.7s cubic-bezier(.22,1,.36,1) infinite; }
  .da-tactile { transition:transform .16s cubic-bezier(.22,1,.36,1), background-color .22s, color .22s, border-color .22s, opacity .2s, width .36s cubic-bezier(.22,1,.36,1); }
  .da-tactile:active { transform:scale(.955); }
  .da-btn-sweep { position:relative; overflow:hidden; }
  .da-btn-sweep::after { content:""; position:absolute; inset:0; width:42%; background:linear-gradient(90deg,transparent,rgba(255,255,255,.32),transparent); transform:translateX(-140%) skewX(-22deg); pointer-events:none; }
  .da-btn-sweep:hover::after, .da-btn-sweep.da-auto-sheen::after { animation:da-sheen .78s cubic-bezier(.22,1,.36,1); }
  .da-field-wrap { position:relative; transition:transform .22s cubic-bezier(.22,1,.36,1); }
  .da-field-wrap:focus-within { transform:translateY(-1.5px); }
  .da-beam { position:absolute; left:14px; right:14px; bottom:0; height:2px; border-radius:999px; transform:scaleX(0); transform-origin:center; transition:transform .28s cubic-bezier(.22,1,.36,1); pointer-events:none; }
  .da-field-wrap:focus-within .da-beam { transform:scaleX(1); }
  @media (prefers-reduced-motion:reduce) {
    .da-shake,.da-card-in,.da-enter,.da-pop,.da-hop,.da-breath,.da-slide,.da-roll,.da-stamp,.da-ring,.da-spin,.da-spin-slow,.da-check-draw,.da-slot-flip,.da-wave-gold,.da-domino-shake,.da-plane-fly,.da-confetti,.da-seg-pop,.da-caret,.da-scan,.da-radar,.da-btn-sweep::after { animation:none!important; }
  }
`;

export type DexTurnstileState = "idle" | "verifying" | "verified" | "error";

const CONFETTI_SPECS = [
  { x: "-72px", y: "-48px", r: "-35deg", c: "#FF3B3B", s: 10, round: true },
  { x: "74px",  y: "-44px", r: "40deg",  c: "#FFD63B", s: 9,  round: false },
  { x: "-52px", y: "-76px", r: "25deg",  c: "#FFD63B", s: 8,  round: false },
  { x: "48px",  y: "-72px", r: "-50deg", c: "#0A0A0D", s: 9,  round: true },
  { x: "-84px", y: "-8px",  r: "60deg",  c: "#0A0A0D", s: 8,  round: false },
  { x: "86px",  y: "-6px",  r: "-30deg", c: "#FF3B3B", s: 10, round: true },
  { x: "-20px", y: "-88px", r: "15deg",  c: "#FF3B3B", s: 8,  round: false },
  { x: "22px",  y: "-84px", r: "-20deg", c: "#FFD63B", s: 9,  round: true },
];

function ConfettiBurst({ activeKey }: { activeKey: number }) {
  if (!activeKey) return null;
  return (
    <div key={activeKey} className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
      {CONFETTI_SPECS.map((d, i) => (
        <span
          key={i}
          className="absolute da-confetti"
          style={{
            width: d.s,
            height: d.s,
            background: d.c,
            borderRadius: d.round ? "9999px" : "2px",
            ["--cx" as string]: d.x,
            ["--cy" as string]: d.y,
            ["--cr" as string]: d.r,
            animationDelay: `${i * 22}ms`,
          }}
        />
      ))}
    </div>
  );
}

function CheckMark({ color = "#0A0A0D", size = 24 }: { color?: string; size?: number }) {
  return (
    <svg viewBox="0 0 28 28" width={size} height={size} fill="none">
      <path
        d="M6 14.5 L11.5 20 L22 8.5"
        stroke={color}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="da-check-draw"
      />
    </svg>
  );
}

function GoogleIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function DiscordIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

/** Subtle pointer-reactive 3D card tilt */
function useCardTilt() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };
  const onLeave = () => setTilt({ rx: 0, ry: 0 });
  const style = {
    transform: `perspective(920px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
    transition: tilt.rx === 0 && tilt.ry === 0 ? "transform 0.48s cubic-bezier(0.22,1,0.36,1)" : "transform 0.08s linear",
  };
  return { onMove, onLeave, style };
}

function fieldCls(isCream: boolean, error?: boolean) {
  if (error) {
    return isCream
      ? "w-full px-4 py-2.5 rounded-[16px] bg-white/85 text-[#0A0A0D] border-2 border-[#FF3B3B] text-[13.5px] font-semibold focus:outline-none placeholder:text-[#0A0A0D]/40"
      : "w-full px-4 py-2.5 rounded-[16px] bg-[#191922] text-[#F4F0E8] border-2 border-[#FF3B3B] text-[13.5px] font-semibold focus:outline-none placeholder:text-white/30";
  }
  return isCream
    ? "w-full px-4 py-2.5 rounded-[16px] bg-white/80 text-[#0A0A0D] border border-black/15 focus:border-[#0A0A0D] text-[13.5px] font-semibold focus:outline-none transition-colors placeholder:text-[#0A0A0D]/40"
    : "w-full px-4 py-2.5 rounded-[16px] bg-[#191922] text-[#F4F0E8] border border-white/15 focus:border-[#FF3B3B] text-[13.5px] font-semibold focus:outline-none transition-colors placeholder:text-white/30";
}

function getPwdScore(pwd: string) {
  let s = 0;
  if (pwd.length >= 6) s++;
  if (pwd.length >= 8) s++;
  if (/\d/.test(pwd)) s++;
  if (/[A-Z]/.test(pwd) || /[^A-Za-z0-9]/.test(pwd)) s++;
  return s;
}

const PWD_LABELS = ["", "Lemah", "Lumayan", "Kuat", "Mantap!"];
const PWD_COLORS = ["", "#FF3B3B", "#FF7A3B", "#0A0A0D", "#FFD63B"];

/* =========================================================
   0. DexTurnstile — Neo-Swiss Cloudflare Turnstile Shell / Slot
   Drop real <Turnstile /> widget via `children`, or use built-in UI state shell.
   ========================================================= */
export function DexTurnstile({
  tone = "cream",
  state: controlledState,
  onStateChange,
  onVerify,
  warn = false,
  children,
  className = "",
}: {
  tone?: DexCardTone;
  state?: DexTurnstileState;
  onStateChange?: (next: DexTurnstileState) => void;
  onVerify?: () => void;
  warn?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  const [innerState, setInnerState] = useState<DexTurnstileState>("idle");
  const state = controlledState ?? innerState;
  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";

  const setSt = (next: DexTurnstileState) => {
    if (controlledState === undefined) setInnerState(next);
    onStateChange?.(next);
  };

  const trigger = () => {
    if (state === "verifying") return;
    if (state === "verified") {
      setSt("idle");
      return;
    }
    setSt("verifying");
    setTimeout(() => {
      setSt("verified");
      onVerify?.();
    }, 900);
  };

  if (children) {
    return (
      <div
        className={`relative rounded-[20px] px-3 py-2 flex items-center justify-center min-h-[66px] ${
          isCream
            ? "bg-black/5 border border-black/10"
            : "bg-white/5 border border-white/10"
        } ${warn ? "border-2 border-[#FF3B3B] da-shake" : ""} ${className}`}
      >
        <style>{AUTH_CSS}</style>
        {children}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={trigger}
      className={`relative w-full min-h-[60px] rounded-[20px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left overflow-hidden cursor-pointer da-tactile ${
        warn || state === "error"
          ? isCream
            ? "bg-white/90 border-2 border-[#FF3B3B] da-shake"
            : "bg-[#191922] border-2 border-[#FF3B3B] da-shake"
          : state === "verified"
            ? isCream
              ? "bg-[#FFD63B]/25 border border-[#0A0A0D]/20"
              : "bg-[#FFD63B]/15 border border-[#FFD63B]/40"
            : isCream
              ? "bg-white/70 border border-black/15 hover:border-[#0A0A0D]/50"
              : "bg-[#191922] border border-white/15 hover:border-white/30"
      } ${className}`}
    >
      <style>{AUTH_CSS}</style>

      {/* Subtle scan bar while verifying */}
      {state === "verifying" && (
        <span
          className="pointer-events-none absolute inset-y-0 left-0 w-24 opacity-25 da-scan"
          style={{ background: "linear-gradient(90deg,transparent,#FF3B3B,transparent)" }}
        />
      )}

      <span className="relative z-10 flex items-center gap-3 min-w-0">
        {/* Status Orb */}
        <span className="relative w-7 h-7 shrink-0 grid place-items-center">
          {state === "idle" && (
            <>
              <span className="absolute inset-0 rounded-full border border-[#FF3B3B]/40 da-radar" />
              <span
                className={`w-6 h-6 rounded-[9px] border-2 transition-colors ${
                  warn
                    ? "border-[#FF3B3B] bg-[#FF3B3B]/10"
                    : isCream
                      ? "border-[#0A0A0D]/40 bg-white"
                      : "border-white/40 bg-[#111116]"
                }`}
              />
            </>
          )}
          {state === "verifying" && (
            <span className="w-6 h-6 rounded-full border-2 border-[#FF3B3B]/25 border-t-[#FF3B3B] da-spin" />
          )}
          {state === "verified" && (
            <span className="relative w-7 h-7 rounded-full bg-[#0A0A0D] grid place-items-center da-pop">
              <span className="absolute inset-0 rounded-full border-2 border-[#FFD63B] da-ring" />
              <CheckMark color="#FFD63B" size={16} />
            </span>
          )}
          {state === "error" && (
            <span className="w-6 h-6 rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-xs font-black grid place-items-center da-pop">
              ×
            </span>
          )}
        </span>

        {/* Label */}
        <span className="min-w-0">
          <span className="block text-[12.5px] font-black tracking-[-0.01em] leading-tight">
            {state === "verified"
              ? "Terverifikasi"
              : state === "verifying"
                ? "Memeriksa..."
                : state === "error"
                  ? "Gagal — coba lagi"
                  : "Saya manusia"}
          </span>
          <span className={`block text-[10px] font-medium leading-tight mt-0.5 ${muted}`}>
            {state === "verified"
              ? "Aman, lanjutkan masuk."
              : state === "verifying"
                ? "Validasi token keamanan"
                : "Perlindungan Cloudflare"}
          </span>
        </span>
      </span>

      {/* Minimal Turnstile Brand Mark */}
      <span className={`relative z-10 flex flex-col items-end shrink-0 ${muted}`}>
        <span className="flex items-center gap-1">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
            <path
              d="M6.5 18h11a3.5 3.5 0 0 0 .5-6.96A5.5 5.5 0 0 0 7.3 9.5a4 4 0 0 0-.8 8.5Z"
              stroke={state === "verified" ? "#0A0A0D" : "currentColor"}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-mono text-[9.5px] font-black tracking-[0.04em]">TURNSTILE</span>
        </span>
        <span className="text-[8.5px] opacity-70 mt-0.5">Privasi · Syarat</span>
      </span>
    </button>
  );
}

/* =========================================================
   1. DexLoginCard — Social-First Google OAuth + Turnstile
   ========================================================= */
export function DexLoginCard({
  tone = "cream",
  requireTurnstile = true,
  turnstileSlot,
  onGoogleLogin,
  onDiscordLogin,
  onSubmit,
  onForgot,
  onRegister,
  className = "",
}: {
  tone?: DexCardTone;
  requireTurnstile?: boolean;
  turnstileSlot?: React.ReactNode;
  onGoogleLogin?: () => void;
  onDiscordLogin?: () => void;
  onSubmit?: (data: { email: string; password: string }) => void;
  onForgot?: () => void;
  onRegister?: () => void;
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [focus, setFocus] = useState<"none" | "email" | "password">("none");
  const [tsState, setTsState] = useState<DexTurnstileState>("idle");
  const [tsWarn, setTsWarn] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "google" | "done">("idle");
  const [doneVia, setDoneVia] = useState<"email" | "google">("email");
  const [shakeKey, setShakeKey] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const cardTilt = useCardTilt();

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";
  const eyeX = focus === "email" ? Math.min(6, Math.max(-5, -5 + email.length * 0.45)) : 0;
  const covering = focus === "password" && !showPwd;
  const peeking = focus === "password" && showPwd;
  const ready = !requireTurnstile || Boolean(turnstileSlot) || tsState === "verified";

  const mascotExpr =
    status === "done"
      ? "wink"
      : error || tsWarn
        ? "confused"
        : covering
          ? "sleepy"
          : peeking
            ? "wink"
            : "normal";

  const pawColor = status === "done" ? "#0A0A0D" : isCream ? "#110909" : "#0A0A0D";

  const handleGoogle = () => {
    if (status === "google" || status === "loading") return;
    setError("");
    setTsWarn(false);
    setStatus("google");
    setTimeout(() => {
      setDoneVia("google");
      setStatus("done");
      setBurstKey((k) => k + 1);
      onGoogleLogin?.();
    }, 680);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Isi email & password dulu ya.");
      setShakeKey((k) => k + 1);
      return;
    }
    if (!ready) {
      setTsWarn(true);
      setError("Centang verifikasi keamanan dulu ya.");
      setShakeKey((k) => k + 1);
      return;
    }
    setError("");
    setTsWarn(false);
    setStatus("loading");
    setTimeout(() => {
      setDoneVia("email");
      setStatus("done");
      setBurstKey((k) => k + 1);
      onSubmit?.({ email, password });
    }, 680);
  };

  return (
    <div
      key={shakeKey}
      onMouseMove={cardTilt.onMove}
      onMouseLeave={cardTilt.onLeave}
      style={cardTilt.style}
      className={`relative w-full max-w-[400px] pt-12 ${error && !tsWarn ? "da-shake" : "da-card-in"} ${className}`}
    >
      <style>{AUTH_CSS}</style>

      {/* Reactive peeking mascot + animated paws */}
      <div className="absolute left-8 top-0 h-16 overflow-hidden flex items-end pointer-events-none z-10">
        <div
          className={`relative -mb-3 ${status === "done" ? "da-hop" : focus === "none" && !error ? "da-breath" : ""}`}
          style={{
            transform:
              status === "done"
                ? "translateY(-4px) scale(1.06)"
                : covering
                  ? "translateY(7px) rotate(4deg)"
                  : peeking
                    ? "translateY(-2px) rotate(-3deg)"
                    : `translateX(${eyeX * 0.65}px)`,
            transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          <DexMascot
            bare
            size={64}
            colorway={status === "done" ? "yellow" : isCream ? "crimson" : "cream"}
            expression={mascotExpr}
            eyeOffset={{ x: eyeX, y: focus === "email" ? 2 : 0 }}
            tilt={covering ? 10 : peeking ? -4 : 6}
          />
          <span
            className="absolute left-[13px] w-[14px] h-[16px] rounded-full border-2"
            style={{
              background: pawColor,
              borderColor: status === "done" ? "#FFD63B" : isCream ? "#FF3B3B" : "#F4F0E8",
              bottom: covering ? 31 : -18,
              transform: covering ? "rotate(-16deg)" : "rotate(0deg)",
              transition: "bottom 0.28s cubic-bezier(0.34,1.56,0.64,1), transform 0.28s cubic-bezier(0.34,1.56,0.64,1)",
            }}
          />
          <span
            className="absolute right-[13px] w-[14px] h-[16px] rounded-full border-2"
            style={{
              background: pawColor,
              borderColor: status === "done" ? "#FFD63B" : isCream ? "#FF3B3B" : "#F4F0E8",
              bottom: covering ? 31 : peeking ? 16 : -18,
              transform: covering ? "rotate(16deg)" : peeking ? "rotate(22deg)" : "rotate(0deg)",
              transition: "bottom 0.28s cubic-bezier(0.34,1.56,0.64,1) 0.04s, transform 0.28s cubic-bezier(0.34,1.56,0.64,1)",
            }}
          />
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className={`relative rounded-[32px] p-7 overflow-hidden ${isCream ? "da-paper" : "da-carbon"}`}
      >
        <div className="flex items-baseline justify-between gap-2 da-enter" style={{ ["--d" as string]: "40ms" }}>
          <h2 className="text-[24px] font-black tracking-[-0.03em] leading-none">
            {status === "done" ? "Berhasil masuk" : "Masuk"}
          </h2>
          {onRegister && status !== "done" && (
            <button
              type="button"
              onClick={onRegister}
              className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer da-tactile ${
                isCream ? "bg-black/5 hover:bg-[#0A0A0D] hover:text-[#F4F0E8]" : "bg-white/10 hover:bg-[#F4F0E8] hover:text-[#0A0A0D]"
              }`}
            >
              Daftar
            </button>
          )}
        </div>
        <p className={`mt-1.5 text-[12.5px] font-medium da-enter ${muted}`} style={{ ["--d" as string]: "80ms" }}>
          {status === "done"
            ? doneVia === "google"
              ? "Terhubung via Google — lanjut baca chapter terakhir."
              : "Sesi aktif — lanjut baca chapter terakhir."
            : "Lanjutkan bookmark & riwayat baca DexKomik."}
        </p>

        {status === "done" ? (
          <div className="relative mt-6 flex flex-col items-center gap-4 py-3 da-pop">
            <ConfettiBurst activeKey={burstKey} />
            <div className="relative w-16 h-16 rounded-full bg-[#FFD63B] grid place-items-center">
              <span className="absolute inset-0 rounded-full border-2 border-[#FFD63B] da-ring" />
              <span className="absolute inset-0 rounded-full border-2 border-[#FF3B3B] da-ring" style={{ animationDelay: "120ms" }} />
              <CheckMark color="#0A0A0D" size={28} />
            </div>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setPassword("");
                setTsState("idle");
              }}
              className="px-5 py-2 rounded-full bg-[#0A0A0D] text-[#F4F0E8] text-xs font-bold cursor-pointer da-tactile da-btn-sweep"
            >
              Ulang demo
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-3.5">
            {/* Hero Social OAuth */}
            <div className="flex items-center gap-2 da-enter" style={{ ["--d" as string]: "110ms" }}>
              <button
                type="button"
                onClick={handleGoogle}
                disabled={status === "google" || status === "loading"}
                className={`group flex-1 h-[46px] rounded-full px-4 flex items-center justify-center gap-2.5 text-[13px] font-black cursor-pointer da-tactile da-btn-sweep ${
                  isCream
                    ? "bg-white text-[#0A0A0D] border border-black/15 hover:border-[#0A0A0D]"
                    : "bg-[#F4F0E8] text-[#0A0A0D] hover:bg-[#FFD63B]"
                }`}
              >
                {status === "google" ? (
                  <span className="w-4 h-4 rounded-full border-2 border-[#0A0A0D]/25 border-t-[#0A0A0D] da-spin" />
                ) : (
                  <GoogleIcon size={18} />
                )}
                <span>{status === "google" ? "Menghubungkan..." : "Lanjutkan dengan Google"}</span>
                {status !== "google" && (
                  <span className="inline-block text-xs opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:opacity-100">→</span>
                )}
              </button>
              {onDiscordLogin && (
                <button
                  type="button"
                  onClick={onDiscordLogin}
                  aria-label="Masuk dengan Discord"
                  className={`w-[46px] h-[46px] shrink-0 rounded-full grid place-items-center cursor-pointer da-tactile ${
                    isCream
                      ? "bg-black/5 text-[#0A0A0D] hover:bg-[#5865F2] hover:text-white"
                      : "bg-white/10 text-[#F4F0E8] hover:bg-[#5865F2] hover:text-white"
                  }`}
                >
                  <DiscordIcon size={18} />
                </button>
              )}
            </div>

            {/* Clean Divider */}
            <div className="flex items-center gap-3 py-0.5 da-enter" style={{ ["--d" as string]: "140ms" }}>
              <span className={`h-px flex-1 ${isCream ? "bg-black/10" : "bg-white/10"}`} />
              <span className={`text-[10.5px] font-bold tracking-[0.04em] ${muted}`}>atau dengan email</span>
              <span className={`h-px flex-1 ${isCream ? "bg-black/10" : "bg-white/10"}`} />
            </div>

            {/* Email & Password */}
            <div className="space-y-2.5 da-enter" style={{ ["--d" as string]: "170ms" }}>
              <div className="da-field-wrap">
                <input
                  type="text"
                  value={email}
                  onFocus={() => setFocus("email")}
                  onBlur={() => setFocus("none")}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Email atau username"
                  className={fieldCls(isCream, Boolean(error && !email.trim()))}
                />
                <span className="da-beam bg-[#FF3B3B]" />
              </div>

              <div>
                <div className="da-field-wrap">
                  <input
                    type={showPwd ? "text" : "password"}
                    value={password}
                    onFocus={() => setFocus("password")}
                    onBlur={() => setFocus("none")}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Password"
                    className={`${fieldCls(isCream, Boolean(error && !password.trim()))} pr-16`}
                  />
                  <span className="da-beam bg-[#FF3B3B]" />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    className={`absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer da-tactile ${
                      isCream ? "hover:bg-black/10 text-[#0A0A0D]/70" : "hover:bg-white/10 text-white/70"
                    }`}
                  >
                    {showPwd ? "Tutup" : "Lihat"}
                  </button>
                </div>
                {onForgot && (
                  <div className="mt-1.5 flex justify-end">
                    <button
                      type="button"
                      onClick={onForgot}
                      className={`text-[11px] font-semibold cursor-pointer hover:text-[#FF3B3B] ${muted}`}
                    >
                      Lupa password?
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Cloudflare Turnstile */}
            {requireTurnstile && (
              <div className="da-enter" style={{ ["--d" as string]: "210ms" }}>
                <DexTurnstile
                  tone={tone}
                  state={tsState}
                  warn={tsWarn}
                  onStateChange={(next) => {
                    setTsState(next);
                    if (next === "verified") {
                      setTsWarn(false);
                      setError("");
                    }
                  }}
                >
                  {turnstileSlot}
                </DexTurnstile>
              </div>
            )}

            {error && (
              <div className="text-[11.5px] font-bold text-[#FF3B3B] da-slide">{error}</div>
            )}

            <div className="flex justify-center pt-0.5 da-enter" style={{ ["--d" as string]: "250ms" }}>
              <button
                type="submit"
                disabled={status === "loading" || status === "google"}
                className={`group h-[46px] rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-tactile da-btn-sweep flex items-center justify-center gap-2 hover:opacity-95 ${
                  ready ? "da-auto-sheen" : "opacity-80"
                }`}
                style={{ width: status === "loading" ? 48 : "100%" }}
              >
                {status === "loading" ? (
                  <span className="w-5 h-5 rounded-full border-2 border-[#F4F0E8]/40 border-t-[#F4F0E8] da-spin" />
                ) : (
                  <>
                    <span>Masuk</span>
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

/* =========================================================
   2. DexRegisterCard — Google OAuth + Avatar Picker + Turnstile
   ========================================================= */
const AVATAR_CHOICES: { key: "crimson" | "yellow" | "cream" | "dark"; hex: string }[] = [
  { key: "crimson", hex: "#FF3B3B" },
  { key: "yellow",  hex: "#FFD63B" },
  { key: "cream",   hex: "#F4F0E8" },
  { key: "dark",    hex: "#1E1E26" },
];

export function DexRegisterCard({
  tone = "cream",
  requireTurnstile = true,
  turnstileSlot,
  onGoogleRegister,
  onSubmit,
  onLogin,
  className = "",
}: {
  tone?: DexCardTone;
  requireTurnstile?: boolean;
  turnstileSlot?: React.ReactNode;
  onGoogleRegister?: () => void;
  onSubmit?: (data: { username: string; email: string; password: string; avatar: string }) => void;
  onLogin?: () => void;
  className?: string;
}) {
  const [avatar, setAvatar] = useState<"crimson" | "yellow" | "cream" | "dark">("crimson");
  const [hopKey, setHopKey] = useState(0);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tsState, setTsState] = useState<DexTurnstileState>("idle");
  const [tsWarn, setTsWarn] = useState(false);
  const [done, setDone] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const cardTilt = useCardTilt();

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";
  const score = getPwdScore(password);
  const curHex = AVATAR_CHOICES.find((c) => c.key === avatar)?.hex || "#FF3B3B";
  const tsReady = !requireTurnstile || Boolean(turnstileSlot) || tsState === "verified";

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !email.trim() || score < 2) return;
    if (!tsReady) {
      setTsWarn(true);
      return;
    }
    setDone(true);
    setBurstKey((k) => k + 1);
    onSubmit?.({ username, email, password, avatar });
  };

  return (
    <div
      onMouseMove={cardTilt.onMove}
      onMouseLeave={cardTilt.onLeave}
      style={cardTilt.style}
      className={`relative w-full max-w-[400px] pt-12 da-card-in ${className}`}
    >
      <style>{AUTH_CSS}</style>
      <div className="absolute left-8 top-0 h-16 overflow-hidden flex items-end pointer-events-none z-10">
        {hopKey > 0 && (
          <span
            key={`halo-${hopKey}`}
            className="absolute bottom-1 left-1 w-14 h-14 rounded-full border-2 da-ring"
            style={{ borderColor: curHex }}
          />
        )}
        <div
          key={hopKey}
          className={`-mb-3 ${hopKey > 0 ? "da-hop" : "da-breath"}`}
          style={{ transform: done ? "translateY(-4px) scale(1.06)" : "none" }}
        >
          <DexMascot bare size={64} colorway={avatar} expression={done || score === 4 ? "wink" : "normal"} />
        </div>
      </div>

      <form onSubmit={handle} className={`relative rounded-[32px] p-7 overflow-hidden ${isCream ? "da-paper" : "da-carbon"}`}>
        <div className="flex items-center justify-between gap-2 da-enter" style={{ ["--d" as string]: "40ms" }}>
          <h2 className="text-[24px] font-black tracking-[-0.03em] leading-none">
            {done ? "Akun siap!" : "Buat akun"}
          </h2>
          {!done ? (
            <div className="flex items-center gap-1.5">
              {AVATAR_CHOICES.map((c) => {
                const active = avatar === c.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => {
                      setAvatar(c.key);
                      setHopKey((k) => k + 1);
                    }}
                    aria-label={c.key}
                    className="w-5 h-5 rounded-full cursor-pointer da-tactile"
                    style={{
                      background: c.hex,
                      border: active ? "2px solid #FF3B3B" : "1px solid rgba(128,128,136,0.4)",
                      transform: active ? "scale(1.22)" : "scale(1)",
                    }}
                  />
                );
              })}
            </div>
          ) : null}
        </div>

        {done ? (
          <div className="relative mt-5 flex flex-col items-center text-center gap-3 py-3 da-pop">
            <ConfettiBurst activeKey={burstKey} />
            <div className="px-4 py-1.5 rounded-full bg-[#0A0A0D] text-[#FFD63B] font-mono text-xs font-black da-stamp">
              @{username || "reader"}
            </div>
            <p className={`text-[13px] font-medium ${muted}`}>Selamat datang di DexKomik.</p>
            <button
              type="button"
              onClick={() => {
                setDone(false);
                setPassword("");
                setTsState("idle");
              }}
              className="mt-1 px-5 py-2 rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-xs font-bold cursor-pointer da-tactile da-btn-sweep"
            >
              Ulang demo
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <button
              type="button"
              onClick={() => {
                setDone(true);
                setBurstKey((k) => k + 1);
                onGoogleRegister?.();
              }}
              className={`group w-full h-[44px] rounded-full px-4 flex items-center justify-center gap-2.5 text-[13px] font-black cursor-pointer da-tactile da-btn-sweep da-enter ${
                isCream
                  ? "bg-white text-[#0A0A0D] border border-black/15 hover:border-[#0A0A0D]"
                  : "bg-[#F4F0E8] text-[#0A0A0D] hover:bg-[#FFD63B]"
              }`}
              style={{ ["--d" as string]: "90ms" }}
            >
              <GoogleIcon size={17} />
              <span>Daftar dengan Google</span>
            </button>

            <div className="flex items-center gap-3 py-0.5 da-enter" style={{ ["--d" as string]: "120ms" }}>
              <span className={`h-px flex-1 ${isCream ? "bg-black/10" : "bg-white/10"}`} />
              <span className={`text-[10.5px] font-bold tracking-[0.04em] ${muted}`}>atau isi data</span>
              <span className={`h-px flex-1 ${isCream ? "bg-black/10" : "bg-white/10"}`} />
            </div>

            <div className="space-y-2.5 da-enter" style={{ ["--d" as string]: "150ms" }}>
              <div className="da-field-wrap">
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="@username" className={fieldCls(isCream)} />
                <span className="da-beam" style={{ background: curHex === "#F4F0E8" ? "#0A0A0D" : curHex }} />
              </div>
              <div className="da-field-wrap">
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@kamu.id" className={fieldCls(isCream)} />
                <span className="da-beam" style={{ background: curHex === "#F4F0E8" ? "#0A0A0D" : curHex }} />
              </div>
              <div className="da-field-wrap">
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Buat password (min. 6 karakter)" className={fieldCls(isCream)} />
                <span className="da-beam" style={{ background: score === 4 ? "#FFD63B" : "#FF3B3B" }} />
              </div>
              <div className="pt-0.5 flex items-center gap-2">
                <div className="flex-1 grid grid-cols-4 gap-1.5 h-1.5">
                  {[1, 2, 3, 4].map((n) => (
                    <span
                      key={`${n}-${score >= n}`}
                      className={`rounded-full transition-colors duration-200 ${score >= n ? "da-seg-pop" : ""}`}
                      style={{
                        background:
                          score >= n
                            ? score === 4
                              ? "#FFD63B"
                              : score >= 3 && !isCream
                                ? "#F4F0E8"
                                : PWD_COLORS[score]
                            : isCream
                              ? "rgba(10,10,13,0.12)"
                              : "rgba(244,240,232,0.14)",
                        animationDelay: `${(n - 1) * 45}ms`,
                      }}
                    />
                  ))}
                </div>
                <span className="relative h-4 w-16 overflow-hidden text-right">
                  <span key={score} className={`block font-mono text-[10px] font-bold da-roll ${muted}`}>
                    {PWD_LABELS[score] || "—"}
                  </span>
                </span>
              </div>
            </div>

            {requireTurnstile && (
              <div className="da-enter" style={{ ["--d" as string]: "200ms" }}>
                <DexTurnstile
                  tone={tone}
                  state={tsState}
                  warn={tsWarn}
                  onStateChange={(next) => {
                    setTsState(next);
                    if (next === "verified") setTsWarn(false);
                  }}
                >
                  {turnstileSlot}
                </DexTurnstile>
              </div>
            )}

            <button
              type="submit"
              className="group w-full h-[46px] rounded-full bg-[#0A0A0D] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-tactile da-btn-sweep hover:bg-[#FF3B3B] flex items-center justify-center gap-2 da-enter"
              style={!isCream ? { background: "#FF3B3B", color: "#F4F0E8", ["--d" as string]: "240ms" } : { ["--d" as string]: "240ms" }}
            >
              <span>Buat akun</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
            </button>

            {onLogin && (
              <div className="pt-1 text-center">
                <button type="button" onClick={onLogin} className={`text-[11.5px] font-bold underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B] ${muted}`}>
                  Sudah punya akun? Masuk
                </button>
              </div>
            )}
          </div>
        )}
      </form>
    </div>
  );
}

/* =========================================================
   3. DexResetPassword — Paper Plane Launch, Turnstile & Countdown Ring
   ========================================================= */
export function DexResetPassword({
  tone = "cream",
  requireTurnstile = true,
  turnstileSlot,
  onSend,
  className = "",
}: {
  tone?: DexCardTone;
  requireTurnstile?: boolean;
  turnstileSlot?: React.ReactNode;
  onSend?: (email: string) => void;
  className?: string;
}) {
  const [step, setStep] = useState<"form" | "sending" | "sent">("form");
  const [email, setEmail] = useState("");
  const [tsState, setTsState] = useState<DexTurnstileState>("idle");
  const [tsWarn, setTsWarn] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const cardTilt = useCardTilt();

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";
  const R = 8, C = 2 * Math.PI * R, cdOff = C * (1 - cooldown / 60);
  const tsReady = !requireTurnstile || Boolean(turnstileSlot) || tsState === "verified";

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || step === "sending") return;
    if (!tsReady) {
      setTsWarn(true);
      return;
    }
    setStep("sending");
    setTimeout(() => {
      setStep("sent");
      setCooldown(60);
      onSend?.(email);
    }, 520);
  };

  return (
    <div
      onMouseMove={cardTilt.onMove}
      onMouseLeave={cardTilt.onLeave}
      style={cardTilt.style}
      className={`w-full max-w-[390px] rounded-[32px] p-7 da-card-in ${isCream ? "da-paper" : "da-carbon"} ${className}`}
    >
      <style>{AUTH_CSS}</style>
      {step !== "sent" ? (
        <form onSubmit={send} className="da-slide space-y-3.5">
          <div className="relative w-14 h-14 flex items-center justify-center">
            <svg viewBox="0 0 56 56" width="56" height="56" className="absolute inset-0 da-spin-slow">
              <circle cx="28" cy="28" r="25" fill="none" stroke="#FF3B3B" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.55" />
            </svg>
            <div className="w-11 h-11 rounded-full bg-[#FFD63B] grid place-items-center da-breath">
              <DexMascot bare size={24} colorway="yellow" expression={step === "sending" ? "wink" : "normal"} />
            </div>
          </div>
          <div>
            <h2 className="text-[22px] font-black tracking-[-0.03em] leading-tight">Reset password</h2>
            <p className={`mt-1.5 text-[12.5px] leading-relaxed ${muted}`}>
              Masukkan email akunmu, kami kirim tautan pemulihan dalam beberapa detik.
            </p>
          </div>
          <div className="da-field-wrap">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="kamu@dexkomik.web.id"
              className={fieldCls(isCream)}
            />
            <span className="da-beam bg-[#FF3B3B]" />
          </div>
          {requireTurnstile && (
            <DexTurnstile
              tone={tone}
              state={tsState}
              warn={tsWarn}
              onStateChange={(next) => {
                setTsState(next);
                if (next === "verified") setTsWarn(false);
              }}
            >
              {turnstileSlot}
            </DexTurnstile>
          )}
          <button
            type="submit"
            className="w-full h-[46px] rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-tactile da-btn-sweep hover:opacity-95 flex items-center justify-center gap-2"
          >
            <span>{step === "sending" ? "Mengirim..." : "Kirim tautan"}</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" className={step === "sending" ? "da-plane-fly" : ""}>
              <path d="M21 3L3 10.5l7.5 3L13.5 21 21 3z" stroke="#F4F0E8" strokeWidth="2.2" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
      ) : (
        <div className="text-center py-2 da-pop">
          <div className="relative mx-auto w-16 h-16 rounded-full bg-[#0A0A0D] grid place-items-center mb-4">
            <span className="absolute inset-0 rounded-full border-2 border-[#FFD63B] da-ring" />
            <span className="absolute inset-0 rounded-full border-2 border-[#FF3B3B] da-ring" style={{ animationDelay: "140ms" }} />
            <CheckMark color="#FFD63B" size={28} />
          </div>
          <h2 className="text-[22px] font-black tracking-[-0.03em]">Cek inbox kamu</h2>
          <div className={`mt-2 inline-block px-3.5 py-1 rounded-full font-mono text-[11px] font-bold ${isCream ? "bg-black/10" : "bg-white/10"}`}>
            {email}
          </div>
          <div className="mt-5 flex items-center justify-center gap-4 text-xs font-bold">
            <button
              type="button"
              disabled={cooldown > 0}
              onClick={() => setCooldown(60)}
              className="inline-flex items-center gap-1.5 underline underline-offset-4 cursor-pointer disabled:opacity-60 hover:text-[#FF3B3B]"
            >
              {cooldown > 0 && (
                <svg viewBox="0 0 20 20" width="18" height="18" className="-rotate-90">
                  <circle cx="10" cy="10" r={R} fill="none" stroke="rgba(128,128,136,0.25)" strokeWidth="2.5" />
                  <circle cx="10" cy="10" r={R} fill="none" stroke="#FF3B3B" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={cdOff} style={{ transition: "stroke-dashoffset 0.9s linear" }} />
                </svg>
              )}
              <span className="tabular-nums">{cooldown > 0 ? `Kirim ulang (${cooldown}d)` : "Kirim ulang"}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStep("form");
                setTsState("idle");
              }}
              className={`cursor-pointer hover:text-[#FF3B3B] ${muted}`}
            >
              Ubah email
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   4. DexOtpVerify — 3D Slot Flip, Domino Wave & Confetti Burst
   ========================================================= */
export function DexOtpVerify({
  tone = "cream",
  onComplete,
  className = "",
}: {
  tone?: DexCardTone;
  onComplete?: (code: string) => void;
  className?: string;
}) {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [status, setStatus] = useState<"idle" | "error" | "ok">("idle");
  const [activeIdx, setActiveIdx] = useState(-1);
  const [waveKey, setWaveKey] = useState(0);
  const [flipKeys, setFlipKeys] = useState([0, 0, 0, 0, 0, 0]);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const cardTilt = useCardTilt();
  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";

  const evaluate = (next: string[]) => {
    if (next.every((d) => d !== "")) {
      const code = next.join("");
      if (code === "000000") {
        setStatus("error");
        setWaveKey((k) => k + 1);
      } else {
        setStatus("ok");
        setWaveKey((k) => k + 1);
        onComplete?.(code);
      }
    } else if (status !== "idle") {
      setStatus("idle");
    }
  };

  const setAt = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, "");
    if (!clean) {
      const next = [...digits];
      next[idx] = "";
      setDigits(next);
      setStatus("idle");
      return;
    }
    const next = [...digits];
    const fk = [...flipKeys];
    const chars = clean.slice(0, 6 - idx).split("");
    chars.forEach((ch, off) => {
      next[idx + off] = ch;
      fk[idx + off] = fk[idx + off] + 1;
    });
    setDigits(next);
    setFlipKeys(fk);
    const focusIdx = Math.min(5, idx + chars.length);
    refs.current[focusIdx]?.focus();
    evaluate(next);
  };

  return (
    <div
      onMouseMove={cardTilt.onMove}
      onMouseLeave={cardTilt.onLeave}
      style={cardTilt.style}
      className={`relative w-full max-w-[390px] rounded-[32px] p-7 text-center overflow-hidden da-card-in ${isCream ? "da-paper" : "da-carbon"} ${status === "error" ? "da-shake" : ""} ${className}`}
    >
      <style>{AUTH_CSS}</style>
      {status === "ok" && <ConfettiBurst activeKey={waveKey} />}
      <div className={`mx-auto mb-3 inline-flex ${status === "ok" ? "da-hop" : "da-breath"}`}>
        <DexMascot
          bare
          size={48}
          colorway={status === "ok" ? "yellow" : status === "error" ? "crimson" : isCream ? "cream" : "dark"}
          expression={status === "ok" ? "wink" : status === "error" ? "confused" : "normal"}
        />
      </div>
      <h2 className="text-[22px] font-black tracking-[-0.03em]">
        {status === "ok" ? "Terverifikasi" : "Kode verifikasi"}
      </h2>
      <p className={`mt-1 text-[12.5px] ${muted}`}>
        {status === "ok" ? "Email kamu sudah aman." : status === "error" ? "Kode salah — coba angka lain." : "Masukkan 6 digit dari email."}
      </p>

      <div className="mt-5 grid grid-cols-6 gap-2">
        {digits.map((d, i) => (
          <div key={`${i}-${status === "idle" ? flipKeys[i] : waveKey}`} className="relative">
            <input
              ref={(el) => { refs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={d}
              onFocus={() => setActiveIdx(i)}
              onBlur={() => setActiveIdx(-1)}
              onChange={(e) => setAt(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !digits[i] && i > 0) {
                  refs.current[i - 1]?.focus();
                }
              }}
              style={{ ["--d" as string]: `${i * 55}ms` }}
              className={`w-full h-12 rounded-[16px] text-center text-lg font-black tabular-nums focus:outline-none transition-all ${
                status === "ok"
                  ? "bg-[#FFD63B] text-[#0A0A0D] da-wave-gold"
                  : status === "error"
                    ? "border-2 border-[#FF3B3B] bg-white/85 text-[#FF3B3B] da-domino-shake"
                    : d
                      ? isCream
                        ? "bg-[#0A0A0D] text-[#F4F0E8] da-slot-flip"
                        : "bg-[#FF3B3B] text-[#F4F0E8] da-slot-flip"
                      : isCream
                        ? "bg-white/80 border border-black/15 focus:border-[#FF3B3B] focus:-translate-y-0.5"
                        : "bg-[#191922] border border-white/15 focus:border-[#FF3B3B] focus:-translate-y-0.5"
              }`}
            />
            {status === "idle" && activeIdx === i && !d && (
              <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-5 rounded-full bg-[#FF3B3B] da-caret" />
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          setDigits(["", "", "", "", "", ""]);
          setStatus("idle");
          refs.current[0]?.focus();
        }}
        className={`mt-5 text-[11.5px] font-bold underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B] ${muted}`}
      >
        Reset kode
      </button>
    </div>
  );
}

/* =========================================================
   5. DexNewPassword — Progress Strip, Draw Check Pills & Sheen CTA
   ========================================================= */
export function DexNewPassword({
  tone = "cream",
  onSubmit,
  className = "",
}: {
  tone?: DexCardTone;
  onSubmit?: (password: string) => void;
  className?: string;
}) {
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [done, setDone] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const cardTilt = useCardTilt();

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";
  const okLen = p1.length >= 8;
  const okNum = /\d/.test(p1);
  const okMatch = p1.length > 0 && p1 === p2;
  const metCount = Number(okLen) + Number(okNum) + Number(okMatch);
  const ready = metCount === 3;

  const rules = [
    { label: "8+ karakter", ok: okLen },
    { label: "Ada angka", ok: okNum },
    { label: "Cocok", ok: okMatch },
  ];

  return (
    <div
      onMouseMove={cardTilt.onMove}
      onMouseLeave={cardTilt.onLeave}
      style={cardTilt.style}
      className={`relative w-full max-w-[390px] rounded-[32px] p-7 overflow-hidden da-card-in ${isCream ? "da-paper" : "da-carbon"} ${className}`}
    >
      <style>{AUTH_CSS}</style>
      {done ? (
        <div className="relative text-center py-3 da-pop">
          <ConfettiBurst activeKey={burstKey} />
          <div className="relative mx-auto w-16 h-16 rounded-full bg-[#FFD63B] grid place-items-center mb-3">
            <span className="absolute inset-0 rounded-full border-2 border-[#FFD63B] da-ring" />
            <CheckMark color="#0A0A0D" size={28} />
          </div>
          <h2 className="text-[22px] font-black tracking-[-0.03em]">Password baru aktif</h2>
          <p className={`mt-1 text-[12.5px] ${muted}`}>Sekarang kamu bisa masuk dengan password baru.</p>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setP1("");
              setP2("");
            }}
            className="mt-5 px-6 py-2.5 rounded-full bg-[#0A0A0D] text-[#F4F0E8] text-xs font-bold cursor-pointer da-tactile da-btn-sweep"
          >
            Selesai
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!ready) return;
            setDone(true);
            setBurstKey((k) => k + 1);
            onSubmit?.(p1);
          }}
        >
          <h2 className="text-[22px] font-black tracking-[-0.03em] da-enter" style={{ ["--d" as string]: "40ms" }}>Password baru</h2>
          <p className={`mt-1 text-[12.5px] da-enter ${muted}`} style={{ ["--d" as string]: "80ms" }}>Pilih kombinasi yang mudah kamu ingat.</p>

          <div className={`mt-3.5 h-1.5 rounded-full overflow-hidden ${isCream ? "bg-black/10" : "bg-white/10"}`}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${(metCount / 3) * 100}%`,
                background: ready ? "#FFD63B" : "#FF3B3B",
                transitionTimingFunction: "cubic-bezier(0.34,1.56,0.64,1)",
              }}
            />
          </div>

          <div className="mt-4 space-y-3 da-enter" style={{ ["--d" as string]: "130ms" }}>
            <div className="da-field-wrap">
              <input type="password" value={p1} onChange={(e) => setP1(e.target.value)} placeholder="Password baru" className={fieldCls(isCream)} />
              <span className="da-beam" style={{ background: ready ? "#FFD63B" : "#FF3B3B" }} />
            </div>
            <div className="da-field-wrap">
              <input type="password" value={p2} onChange={(e) => setP2(e.target.value)} placeholder="Ulangi password" className={fieldCls(isCream)} />
              <span className="da-beam" style={{ background: okMatch ? "#FFD63B" : "#FF3B3B" }} />
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {rules.map((r) => (
              <span
                key={`${r.label}-${r.ok}`}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all duration-200 ${r.ok ? "da-pop" : ""}`}
                style={{
                  background: r.ok ? "#0A0A0D" : isCream ? "rgba(10,10,13,0.08)" : "rgba(244,240,232,0.1)",
                  color: r.ok ? "#FFD63B" : undefined,
                  opacity: r.ok ? 1 : 0.55,
                }}
              >
                {r.ok ? <CheckMark color="#FFD63B" size={12} /> : <span>·</span>}
                <span>{r.label}</span>
              </span>
            ))}
          </div>

          <button
            type="submit"
            disabled={!ready}
            className={`mt-5 w-full py-3 rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-tactile da-btn-sweep disabled:opacity-40 flex items-center justify-center gap-2 ${ready ? "da-auto-sheen da-pop" : ""}`}
          >
            <span>Simpan password</span>
            {ready && <span>→</span>}
          </button>
        </form>
      )}
    </div>
  );
}
