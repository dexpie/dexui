"use client";

import { useEffect, useRef, useState } from "react";
import { DexMascot } from "./DexMascot";
import type { DexCardTone } from "./DexComicKit";

const AUTH_CSS = `
  .da-paper { background:#F4F0E8; color:#0A0A0D; background-image:radial-gradient(rgba(10,10,13,.06) 1px,transparent 0); background-size:8px 8px; }
  .da-carbon { background:#111116; color:#F4F0E8; box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 0 0 1px rgba(255,255,255,.09); }
  .da-ht { background-image:radial-gradient(rgba(10,10,13,.16) 1.25px,transparent 0); background-size:6px 6px; }
  .da-ht-l { background-image:radial-gradient(rgba(244,240,232,.14) 1.15px,transparent 0); background-size:6px 6px; }
  @keyframes da-shake { 0%,100%{transform:translateX(0)} 18%{transform:translateX(-8px)} 36%{transform:translateX(7px)} 54%{transform:translateX(-5px)} 72%{transform:translateX(3px)} }
  @keyframes da-card-in { from{opacity:0;transform:translateY(20px) scale(.97)} to{opacity:1;transform:translateY(0) scale(1)} }
  @keyframes da-enter { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  @keyframes da-pop { 0%{transform:scale(.82);opacity:0} 58%{transform:scale(1.06);opacity:1} 100%{transform:scale(1);opacity:1} }
  @keyframes da-stamp { 0%{opacity:0;transform:scale(2.1) rotate(-22deg)} 60%{opacity:1;transform:scale(.94) rotate(-8deg)} 100%{opacity:1;transform:scale(1) rotate(-10deg)} }
  @keyframes da-hop { 0%{transform:translateY(0)} 38%{transform:translateY(-11px) rotate(-4deg)} 70%{transform:translateY(2px) rotate(2deg)} 100%{transform:translateY(0)} }
  @keyframes da-breath { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-3px)} }
  @keyframes da-spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
  @keyframes da-check { from{stroke-dashoffset:34} to{stroke-dashoffset:0} }
  @keyframes da-key-pop { 0%{transform:translateY(-4px) scale(.94)} 55%{transform:translateY(2px) scale(1.03)} 100%{transform:translateY(0) scale(1)} }
  @keyframes da-wave { 0%{transform:translateY(0) rotate(0)} 42%{transform:translateY(-9px) rotate(-3deg)} 76%{transform:translateY(2px)} 100%{transform:translateY(0) rotate(0)} }
  @keyframes da-race { from{transform:scaleX(0)} to{transform:scaleX(1)} }
  @keyframes da-roll { from{opacity:0;transform:translateY(110%)} to{opacity:1;transform:translateY(0)} }
  @keyframes da-caret { 0%,45%{opacity:1} 55%,100%{opacity:0} }
  @keyframes da-plane { 0%{transform:translate(0,0) scale(1);opacity:1} 100%{transform:translate(34px,-28px) scale(.45);opacity:0} }
  @keyframes da-wipe { from{clip-path:inset(0 100% 0 0)} to{clip-path:inset(0 0 0 0)} }

  .da-shake { animation:da-shake .38s cubic-bezier(.36,.07,.19,.97); }
  .da-card-in { animation:da-card-in .48s cubic-bezier(.22,1,.36,1) both; }
  .da-enter { animation:da-enter .4s cubic-bezier(.22,1,.36,1) var(--d,0ms) both; }
  .da-pop { animation:da-pop .32s cubic-bezier(.34,1.56,.64,1) both; }
  .da-stamp { animation:da-stamp .36s cubic-bezier(.34,1.56,.64,1) both; }
  .da-hop { animation:da-hop .5s cubic-bezier(.34,1.56,.64,1); }
  .da-breath { animation:da-breath 2.8s ease-in-out infinite; }
  .da-spin { animation:da-spin .7s linear infinite; }
  .da-check { stroke-dasharray:34; stroke-dashoffset:34; animation:da-check .4s cubic-bezier(.22,1,.36,1) .06s forwards; }
  .da-key-pop { animation:da-key-pop .24s cubic-bezier(.34,1.56,.64,1) both; }
  .da-wave { animation:da-wave .46s cubic-bezier(.34,1.56,.64,1) var(--d,0ms) both; }
  .da-race { transform-origin:left center; animation:da-race .85s cubic-bezier(.22,1,.36,1) forwards; }
  .da-roll { animation:da-roll .24s cubic-bezier(.22,1,.36,1) both; }
  .da-caret { animation:da-caret .95s steps(1) infinite; }
  .da-plane { animation:da-plane .5s cubic-bezier(.22,1,.36,1) forwards; }
  .da-wipe { animation:da-wipe .42s cubic-bezier(.22,1,.36,1) both; }
  .da-line-wrap { position:relative; }
  .da-line-bar { position:absolute; left:0; right:0; bottom:0; height:2px; transform:scaleX(0); transform-origin:left center; transition:transform .26s cubic-bezier(.22,1,.36,1); pointer-events:none; }
  .da-line-wrap:focus-within .da-line-bar { transform:scaleX(1); }
  .da-press { transition:transform .14s cubic-bezier(.22,1,.36,1), background-color .2s, color .2s, opacity .2s; }
  .da-press:active { transform:translateY(2px) scale(.985); }
  @media (prefers-reduced-motion:reduce) {
    .da-shake,.da-card-in,.da-enter,.da-pop,.da-stamp,.da-hop,.da-breath,.da-spin,.da-check,.da-key-pop,.da-wave,.da-race,.da-roll,.da-caret,.da-plane,.da-wipe { animation:none!important; }
  }
`;

export type DexTurnstileState = "idle" | "verifying" | "verified" | "error";

function CheckMark({ color = "#FFD63B", size = 18 }: { color?: string; size?: number }) {
  return (
    <svg viewBox="0 0 28 28" width={size} height={size} fill="none" aria-hidden="true">
      <path d="M6 14.5 L11.5 20 L22 8.5" stroke={color} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" className="da-check" />
    </svg>
  );
}

function GoogleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function DiscordIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

/** Flush editorial underline input — zero SaaS pill-box soup */
function lineInputCls(isCream: boolean) {
  return isCream
    ? "w-full py-2.5 bg-transparent text-[#0A0A0D] border-b border-black/20 text-[14.5px] font-bold tracking-[-0.01em] focus:outline-none placeholder:text-[#0A0A0D]/30"
    : "w-full py-2.5 bg-transparent text-[#F4F0E8] border-b border-white/20 text-[14.5px] font-bold tracking-[-0.01em] focus:outline-none placeholder:text-white/30";
}

function getPwdScore(pwd: string) {
  let s = 0;
  if (pwd.length >= 6) s++;
  if (pwd.length >= 8) s++;
  if (/\d/.test(pwd)) s++;
  if (/[A-Z]/.test(pwd) || /[^A-Za-z0-9]/.test(pwd)) s++;
  return s;
}

const PWD_LABELS = ["—", "Lemah", "Lumayan", "Kuat", "Aman"];

/* =========================================================
   0. DexTurnstile — Architectural Hairline Security Strip
   Flush band (no box-inside-box clutter). Accepts real widget via `children`.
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
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";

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
    }, 860);
  };

  if (children) {
    return (
      <div
        className={`relative py-2.5 border-y flex items-center justify-center min-h-[60px] ${
          warn ? "border-[#FF3B3B] da-shake" : isCream ? "border-black/15" : "border-white/15"
        } ${className}`}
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
      className={`relative w-full py-3 flex items-center justify-between gap-3 text-left overflow-hidden cursor-pointer da-press border-y transition-colors ${
        warn || state === "error"
          ? "border-[#FF3B3B] text-[#FF3B3B] da-shake"
          : state === "verified"
            ? isCream
              ? "border-[#0A0A0D] bg-[#FFD63B] px-3 -mx-0 text-[#0A0A0D]"
              : "border-[#FFD63B] bg-[#FFD63B] px-3 text-[#0A0A0D]"
            : isCream
              ? "border-black/15 hover:border-[#0A0A0D]"
              : "border-white/15 hover:border-white/50"
      } ${className}`}
    >
      <style>{AUTH_CSS}</style>

      {/* Bottom progress ink race while verifying */}
      {state === "verifying" && (
        <span className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] bg-[#FF3B3B] da-race" />
      )}

      <span className="flex items-center gap-3 min-w-0">
        {state === "idle" && (
          <span
            className={`w-5 h-5 shrink-0 rounded-[5px] border-2 transition-colors ${
              warn
                ? "border-[#FF3B3B]"
                : isCream
                  ? "border-[#0A0A0D]"
                  : "border-[#F4F0E8]"
            }`}
          />
        )}
        {state === "verifying" && (
          <span className="w-5 h-5 shrink-0 rounded-full border-2 border-[#FF3B3B]/30 border-t-[#FF3B3B] da-spin" />
        )}
        {state === "verified" && (
          <span className="w-5 h-5 shrink-0 rounded-[5px] bg-[#0A0A0D] grid place-items-center da-pop">
            <CheckMark color="#FFD63B" size={13} />
          </span>
        )}
        {state === "error" && (
          <span className="w-5 h-5 shrink-0 rounded-[5px] bg-[#FF3B3B] text-[#F4F0E8] text-xs font-black grid place-items-center da-pop">
            ×
          </span>
        )}

        <span className="text-[12.5px] font-black tracking-[-0.01em] truncate">
          {state === "verified"
            ? "Terverifikasi"
            : state === "verifying"
              ? "Memeriksa token..."
              : state === "error"
                ? "Gagal — ulangi"
                : "Verifikasi manusia"}
        </span>
      </span>

      <span className={`shrink-0 flex items-center gap-1.5 font-mono text-[9.5px] font-black tracking-[0.08em] ${state === "verified" ? "text-[#0A0A0D]/70" : muted}`}>
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" aria-hidden="true">
          <path d="M6.5 18h11a3.5 3.5 0 0 0 .5-6.96A5.5 5.5 0 0 0 7.3 9.5a4 4 0 0 0-.8 8.5Z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
        </svg>
        <span>TURNSTILE</span>
      </span>
    </button>
  );
}

/* =========================================================
   1. DexLoginCard — Asymmetric Editorial Split Poster
   Bold color-blocked poster left + architectural underline form right.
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

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";
  const covering = focus === "password" && !showPwd;
  const peeking = focus === "password" && showPwd;
  const eyeX = focus === "email" ? Math.min(7, 2 + email.length * 0.3) : focus === "password" ? 5 : 0;

  const posterBg = status === "done" ? "#FFD63B" : isCream ? "#FF3B3B" : "#FFD63B";
  const mascotColor = status === "done" ? "yellow" : isCream ? "crimson" : "yellow";
  const mascotExpr =
    status === "done" ? "wink" : error || tsWarn ? "confused" : covering ? "sleepy" : peeking ? "wink" : "normal";

  const handleGoogle = () => {
    if (status === "google" || status === "loading") return;
    setError("");
    setTsWarn(false);
    setStatus("google");
    setTimeout(() => {
      setDoneVia("google");
      setStatus("done");
      onGoogleLogin?.();
    }, 640);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Lengkapi email & password.");
      setShakeKey((k) => k + 1);
      return;
    }
    if (requireTurnstile && !turnstileSlot && tsState !== "verified") {
      setTsWarn(true);
      setError("Centang verifikasi dulu.");
      setShakeKey((k) => k + 1);
      return;
    }
    setError("");
    setTsWarn(false);
    setStatus("loading");
    setTimeout(() => {
      setDoneVia("email");
      setStatus("done");
      onSubmit?.({ email, password });
    }, 640);
  };

  return (
    <div
      key={shakeKey}
      className={`w-full max-w-[700px] rounded-[24px] overflow-hidden grid grid-cols-1 md:grid-cols-12 da-card-in ${
        isCream ? "da-paper" : "da-carbon"
      } ${error && !tsWarn ? "da-shake" : ""} ${className}`}
    >
      <style>{AUTH_CSS}</style>

      {/* LEFT: Kinetic Poster Panel */}
      <div
        className="relative md:col-span-5 min-h-[210px] md:min-h-[410px] p-6 flex flex-col justify-between overflow-hidden transition-colors duration-300"
        style={{ background: posterBg, color: "#0A0A0D" }}
      >
        <div className="absolute inset-0 da-ht opacity-45 pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] font-black tracking-[0.14em]">
          <span>DEXKOMIK</span>
          <span>2026</span>
        </div>

        {/* Giant Cropped Poster Typography */}
        <div className="relative z-10 my-4 md:my-auto select-none pointer-events-none">
          <div className="text-[54px] md:text-[62px] font-black tracking-[-0.07em] leading-[0.82]">
            {status === "done" ? (
              <>
                <span className="block da-wipe">YO!</span>
                <span className="block opacity-35">IN.</span>
              </>
            ) : (
              <>
                <span className="block">LOG</span>
                <span className="block text-[#F4F0E8]">IN.</span>
              </>
            )}
          </div>
        </div>

        {/* Architectural Mascot anchored to bottom edge */}
        <div className="relative z-10 h-[76px] flex items-end -mb-6 overflow-hidden">
          <div
            className={`relative ${status === "done" ? "da-hop" : focus === "none" ? "da-breath" : ""}`}
            style={{
              transform: covering ? "translateY(14px) rotate(5deg)" : peeking ? "translateY(-2px) rotate(-3deg)" : "none",
              transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
            }}
          >
            <DexMascot
              bare
              size={84}
              colorway={mascotColor}
              expression={mascotExpr}
              eyeOffset={{ x: eyeX, y: focus === "email" ? 1 : 0 }}
              tilt={covering ? 8 : peeking ? -4 : 6}
            />
            {/* Big dramatic paws covering mascot eyes on hidden password */}
            <span
              className="absolute left-[16px] w-[18px] h-[20px] rounded-full bg-[#0A0A0D]"
              style={{
                border: `2.5px solid ${posterBg}`,
                bottom: covering ? 36 : -22,
                transform: covering ? "rotate(-16deg)" : "rotate(0deg)",
                transition: "bottom 0.28s cubic-bezier(0.34,1.56,0.64,1), transform 0.28s cubic-bezier(0.34,1.56,0.64,1)",
              }}
            />
            <span
              className="absolute right-[16px] w-[18px] h-[20px] rounded-full bg-[#0A0A0D]"
              style={{
                border: `2.5px solid ${posterBg}`,
                bottom: covering ? 36 : peeking ? 18 : -22,
                transform: covering ? "rotate(16deg)" : peeking ? "rotate(22deg)" : "rotate(0deg)",
                transition: "bottom 0.28s cubic-bezier(0.34,1.56,0.64,1) 0.04s, transform 0.28s cubic-bezier(0.34,1.56,0.64,1)",
              }}
            />
          </div>
        </div>
      </div>

      {/* RIGHT: Open Editorial Form (Zero box soup) */}
      <form onSubmit={handleSubmit} className="md:col-span-7 p-7 sm:p-8 flex flex-col justify-between gap-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-[26px] font-black tracking-[-0.04em] leading-none">
            {status === "done" ? "Berhasil" : "Masuk"}
          </h2>
          {onRegister && status !== "done" && (
            <button type="button" onClick={onRegister} className={`text-[12px] font-bold hover:text-[#FF3B3B] cursor-pointer ${muted}`}>
              Daftar →
            </button>
          )}
        </div>

        {status === "done" ? (
          <div className="my-auto py-6 flex flex-col items-start gap-4 da-pop">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A0A0D] text-[#FFD63B] font-mono text-[10px] font-black tracking-[0.1em]">
              <CheckMark color="#FFD63B" size={14} />
              <span>{doneVia === "google" ? "GOOGLE OAUTH" : "SESSION ACTIVE"}</span>
            </div>
            <p className={`text-[14px] font-medium leading-relaxed ${muted}`}>
              Sesi reader kamu aktif. Bookmark &amp; riwayat chapter siap dilanjutkan.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setPassword("");
                setTsState("idle");
              }}
              className={`mt-2 text-xs font-black underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B]`}
            >
              Ulang demo
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Editorial Underline Inputs */}
            <div className="space-y-4">
              <div className="da-line-wrap">
                <label className={`block text-[10.5px] font-bold uppercase tracking-[0.08em] ${muted}`}>Email</label>
                <input
                  type="text"
                  value={email}
                  onFocus={() => setFocus("email")}
                  onBlur={() => setFocus("none")}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="kamu@dexkomik.web.id"
                  className={lineInputCls(isCream)}
                />
                <span className="da-line-bar bg-[#FF3B3B]" />
              </div>

              <div className="da-line-wrap">
                <div className="flex items-center justify-between">
                  <label className={`text-[10.5px] font-bold uppercase tracking-[0.08em] ${muted}`}>Password</label>
                  {onForgot && (
                    <button type="button" onClick={onForgot} className={`text-[11px] font-bold hover:text-[#FF3B3B] cursor-pointer ${muted}`}>
                      Lupa?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPwd ? "text" : "password"}
                    value={password}
                    onFocus={() => setFocus("password")}
                    onBlur={() => setFocus("none")}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="••••••••"
                    className={`${lineInputCls(isCream)} pr-14`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    className={`absolute right-0 bottom-2 text-[11px] font-black cursor-pointer hover:text-[#FF3B3B] ${muted}`}
                  >
                    {showPwd ? "TUTUP" : "LIHAT"}
                  </button>
                </div>
                <span className="da-line-bar bg-[#FF3B3B]" />
              </div>
            </div>

            {/* Flush Architectural Turnstile Strip */}
            {requireTurnstile && (
              <DexTurnstile
                tone={tone}
                state={tsState}
                warn={tsWarn}
                onStateChange={(next) => {
                  setTsState(next);
                  if (next === "verifying" || next === "verified") {
                    setTsWarn(false);
                    setError("");
                  }
                }}
              >
                {turnstileSlot}
              </DexTurnstile>
            )}

            {error && <div className="text-[11.5px] font-black text-[#FF3B3B] da-enter">{error}</div>}

            {/* Primary CTA + Quick Google / Discord Row */}
            <div className="space-y-3 pt-1">
              <button
                type="submit"
                disabled={status === "loading" || status === "google"}
                className="w-full h-[46px] rounded-full bg-[#0A0A0D] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-press hover:bg-[#FF3B3B] flex items-center justify-center gap-2"
                style={!isCream ? { background: "#FF3B3B", color: "#F4F0E8" } : undefined}
              >
                {status === "loading" ? (
                  <span className="w-4 h-4 rounded-full border-2 border-white/35 border-t-white da-spin" />
                ) : (
                  <>
                    <span>Masuk</span>
                    <span>→</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleGoogle}
                  disabled={status === "google" || status === "loading"}
                  className={`flex-1 h-[40px] rounded-full px-4 flex items-center justify-center gap-2 text-[12px] font-black cursor-pointer da-press ${
                    isCream ? "bg-black/5 hover:bg-black/10 text-[#0A0A0D]" : "bg-white/10 hover:bg-white/20 text-[#F4F0E8]"
                  }`}
                >
                  {status === "google" ? (
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-current/30 border-t-current da-spin" />
                  ) : (
                    <GoogleIcon size={15} />
                  )}
                  <span>Google</span>
                </button>
                {onDiscordLogin && (
                  <button
                    type="button"
                    onClick={onDiscordLogin}
                    aria-label="Discord"
                    className={`w-[40px] h-[40px] shrink-0 rounded-full grid place-items-center cursor-pointer da-press ${
                      isCream ? "bg-black/5 hover:bg-[#5865F2] hover:text-white text-[#0A0A0D]" : "bg-white/10 hover:bg-[#5865F2] hover:text-white text-[#F4F0E8]"
                    }`}
                  >
                    <DiscordIcon size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

/* =========================================================
   2. DexRegisterCard — Live Reader Pass Builder (Split 2-col)
   Typing updates your actual DexKomik member card in real time.
   ========================================================= */
const AVATAR_CHOICES: { key: "crimson" | "yellow" | "cream" | "dark"; bg: string }[] = [
  { key: "crimson", bg: "#FF3B3B" },
  { key: "yellow",  bg: "#FFD63B" },
  { key: "cream",   bg: "#E8E2D5" },
  { key: "dark",    bg: "#16161D" },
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
  const [avatar, setAvatar] = useState<"crimson" | "yellow" | "cream" | "dark">("yellow");
  const [hopKey, setHopKey] = useState(0);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tsState, setTsState] = useState<DexTurnstileState>("idle");
  const [tsWarn, setTsWarn] = useState(false);
  const [done, setDone] = useState(false);

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";
  const passBg = AVATAR_CHOICES.find((c) => c.key === avatar)?.bg || "#FFD63B";
  const passFg = avatar === "dark" ? "#F4F0E8" : "#0A0A0D";
  const score = getPwdScore(password);

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !email.trim() || score < 2) return;
    if (requireTurnstile && !turnstileSlot && tsState !== "verified") {
      setTsWarn(true);
      return;
    }
    setDone(true);
    onSubmit?.({ username, email, password, avatar });
  };

  return (
    <div
      className={`w-full max-w-[720px] rounded-[24px] overflow-hidden grid grid-cols-1 md:grid-cols-12 da-card-in ${
        isCream ? "da-paper" : "da-carbon"
      } ${className}`}
    >
      <style>{AUTH_CSS}</style>

      {/* LEFT: Live Reader Pass Preview */}
      <div
        className="relative md:col-span-5 p-6 flex flex-col justify-between overflow-hidden transition-colors duration-300 min-h-[220px]"
        style={{ background: passBg, color: passFg }}
      >
        <div className={`absolute inset-0 pointer-events-none opacity-45 ${avatar === "dark" ? "da-ht-l" : "da-ht"}`} />
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] font-black tracking-[0.14em]">
          <span>MEMBER PASS</span>
          <span>#2026</span>
        </div>

        <div className="relative z-10 my-5 flex flex-col items-start gap-3">
          <div key={hopKey} className={hopKey > 0 ? "da-hop" : "da-breath"}>
            <DexMascot bare size={68} colorway={avatar} expression={done || score === 4 ? "wink" : "normal"} />
          </div>
          <div>
            <div className="text-[22px] font-black tracking-[-0.04em] leading-none truncate max-w-[200px]">
              @{username.trim() || "reader"}
            </div>
            <div className="text-[11px] font-bold opacity-60 mt-1 truncate max-w-[210px]">
              {email.trim() || "kamu@dexkomik.web.id"}
            </div>
          </div>
        </div>

        {/* Swatch dots & password strength integrated directly into pass */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {AVATAR_CHOICES.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => {
                    setAvatar(c.key);
                    setHopKey((k) => k + 1);
                  }}
                  aria-label={c.key}
                  className="w-4 h-4 rounded-full cursor-pointer da-press"
                  style={{
                    background: c.bg,
                    border: avatar === c.key ? `2px solid ${passFg}` : "1px solid rgba(128,128,128,0.45)",
                    transform: avatar === c.key ? "scale(1.22)" : "scale(1)",
                  }}
                />
              ))}
            </div>
            <span className="font-mono text-[9.5px] font-black tracking-[0.08em] opacity-70">{PWD_LABELS[score]}</span>
          </div>
          <div className="grid grid-cols-4 gap-1 h-1.5">
            {[1, 2, 3, 4].map((n) => (
              <span
                key={n}
                className="rounded-full transition-colors duration-200"
                style={{
                  background: score >= n ? passFg : avatar === "dark" ? "rgba(244,240,232,0.18)" : "rgba(10,10,13,0.16)",
                }}
              />
            ))}
          </div>
        </div>

        {done && (
          <div className="absolute right-4 top-12 px-3 py-1 border-2 border-current font-mono text-[10px] font-black tracking-[0.14em] da-stamp">
            ACTIVE
          </div>
        )}
      </div>

      {/* RIGHT: Clean Underline Registration Form */}
      <form onSubmit={handle} className="md:col-span-7 p-7 sm:p-8 flex flex-col justify-between gap-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-[26px] font-black tracking-[-0.04em] leading-none">{done ? "Siap baca" : "Daftar"}</h2>
          {onLogin && !done && (
            <button type="button" onClick={onLogin} className={`text-[12px] font-bold hover:text-[#FF3B3B] cursor-pointer ${muted}`}>
              Masuk →
            </button>
          )}
        </div>

        {done ? (
          <div className="my-auto py-6 space-y-4 da-pop">
            <p className={`text-[14px] font-medium leading-relaxed ${muted}`}>
              Member pass <strong>@{username || "reader"}</strong> aktif. Mulai simpan bookmark sekarang.
            </p>
            <button
              type="button"
              onClick={() => {
                setDone(false);
                setPassword("");
                setTsState("idle");
              }}
              className="text-xs font-black underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B]"
            >
              Ulang demo
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="da-line-wrap">
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="@username" className={lineInputCls(isCream)} />
                <span className="da-line-bar bg-[#FF3B3B]" />
              </div>
              <div className="da-line-wrap">
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@kamu.id" className={lineInputCls(isCream)} />
                <span className="da-line-bar bg-[#FF3B3B]" />
              </div>
              <div className="da-line-wrap">
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (min. 6 karakter)" className={lineInputCls(isCream)} />
                <span className="da-line-bar bg-[#FF3B3B]" />
              </div>
            </div>

            {requireTurnstile && (
              <DexTurnstile
                tone={tone}
                state={tsState}
                warn={tsWarn}
                onStateChange={(next) => {
                  setTsState(next);
                  if (next === "verifying" || next === "verified") setTsWarn(false);
                }}
              >
                {turnstileSlot}
              </DexTurnstile>
            )}

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 h-[44px] rounded-full bg-[#0A0A0D] text-[#F4F0E8] text-[13px] font-black cursor-pointer da-press hover:bg-[#FF3B3B]"
                style={!isCream ? { background: "#FF3B3B", color: "#F4F0E8" } : undefined}
              >
                Buat Akun →
              </button>
              <button
                type="button"
                onClick={() => {
                  setDone(true);
                  onGoogleRegister?.();
                }}
                className={`h-[44px] px-4 rounded-full flex items-center gap-2 text-[12px] font-black cursor-pointer da-press ${
                  isCream ? "bg-black/5 hover:bg-black/10 text-[#0A0A0D]" : "bg-white/10 hover:bg-white/20 text-[#F4F0E8]"
                }`}
              >
                <GoogleIcon size={15} />
                <span>Google</span>
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

/* =========================================================
   3. DexResetPassword — Postal Recovery Slip
   Bold top color band w/ mascot cutout + flush underline form.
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

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";
  const R = 8, C = 2 * Math.PI * R, cdOff = C * (1 - cooldown / 60);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || step === "sending") return;
    if (requireTurnstile && !turnstileSlot && tsState !== "verified") {
      setTsWarn(true);
      return;
    }
    setStep("sending");
    setTimeout(() => {
      setStep("sent");
      setCooldown(60);
      onSend?.(email);
    }, 480);
  };

  return (
    <div className={`w-full max-w-[400px] rounded-[24px] overflow-hidden da-card-in ${isCream ? "da-paper" : "da-carbon"} ${className}`}>
      <style>{AUTH_CSS}</style>

      {/* Bold Postal Header Strip */}
      <div className="relative h-[86px] px-6 bg-[#FFD63B] text-[#0A0A0D] flex items-end justify-between overflow-hidden">
        <div className="absolute inset-0 da-ht opacity-40 pointer-events-none" />
        <div className="relative z-10 pb-3.5">
          <div className="font-mono text-[9.5px] font-black tracking-[0.14em] opacity-65">RECOVERY SLIP</div>
          <div className="text-[28px] font-black tracking-[-0.05em] leading-none">
            {step === "sent" ? "SENT." : "RESET."}
          </div>
        </div>
        <div className="relative z-10 -mb-2.5">
          <DexMascot bare size={62} colorway="yellow" expression={step === "sent" ? "wink" : step === "sending" ? "sleepy" : "normal"} />
        </div>
      </div>

      <div className="p-6 sm:p-7">
        {step !== "sent" ? (
          <form onSubmit={send} className="space-y-5">
            <div className="da-line-wrap">
              <label className={`block text-[10.5px] font-bold uppercase tracking-[0.08em] ${muted}`}>Email akun</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="kamu@dexkomik.web.id" className={lineInputCls(isCream)} />
              <span className="da-line-bar bg-[#FF3B3B]" />
            </div>
            {requireTurnstile && (
              <DexTurnstile
                tone={tone}
                state={tsState}
                warn={tsWarn}
                onStateChange={(next) => {
                  setTsState(next);
                  if (next === "verifying" || next === "verified") setTsWarn(false);
                }}
              >
                {turnstileSlot}
              </DexTurnstile>
            )}
            <button
              type="submit"
              className="w-full h-[46px] rounded-full bg-[#0A0A0D] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-press hover:bg-[#FF3B3B] flex items-center justify-center gap-2"
              style={!isCream ? { background: "#FF3B3B", color: "#F4F0E8" } : undefined}
            >
              <span>{step === "sending" ? "Mengirim..." : "Kirim tautan"}</span>
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" className={step === "sending" ? "da-plane" : ""}>
                <path d="M21 3L3 10.5l7.5 3L13.5 21 21 3z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
        ) : (
          <div className="py-2 space-y-4 da-pop">
            <p className={`text-[13.5px] font-medium leading-relaxed ${muted}`}>
              Tautan pemulihan sudah dikirim ke <strong className={isCream ? "text-[#0A0A0D]" : "text-[#F4F0E8]"}>{email}</strong>.
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-current/10 text-xs font-bold">
              <button
                type="button"
                disabled={cooldown > 0}
                onClick={() => setCooldown(60)}
                className="inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 hover:text-[#FF3B3B]"
              >
                {cooldown > 0 && (
                  <svg viewBox="0 0 20 20" width="16" height="16" className="-rotate-90">
                    <circle cx="10" cy="10" r={R} fill="none" stroke="rgba(128,128,136,0.25)" strokeWidth="2.5" />
                    <circle cx="10" cy="10" r={R} fill="none" stroke="#FF3B3B" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={cdOff} style={{ transition: "stroke-dashoffset 0.9s linear" }} />
                  </svg>
                )}
                <span className="tabular-nums">{cooldown > 0 ? `Ulang (${cooldown}d)` : "Kirim ulang"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep("form");
                  setTsState("idle");
                }}
                className={`cursor-pointer hover:text-[#FF3B3B] ${muted}`}
              >
                Ganti email
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   4. DexOtpVerify — Tactile Punch-Card Code Strip
   Bold colored progress band + keycap slots + domino wave.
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
  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";
  const filled = digits.filter(Boolean).length;
  const bandBg = status === "ok" ? "#FFD63B" : status === "error" ? "#FF3B3B" : "#0A0A0D";
  const bandFg = status === "ok" ? "#0A0A0D" : "#F4F0E8";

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
      fk[idx + off]++;
    });
    setDigits(next);
    setFlipKeys(fk);
    refs.current[Math.min(5, idx + chars.length)]?.focus();
    evaluate(next);
  };

  return (
    <div className={`w-full max-w-[420px] rounded-[24px] overflow-hidden da-card-in ${isCream ? "da-paper" : "da-carbon"} ${status === "error" ? "da-shake" : ""} ${className}`}>
      <style>{AUTH_CSS}</style>

      {/* Bold Band Header w/ 6-dot tracker */}
      <div className="px-6 py-4 flex items-center justify-between transition-colors duration-300" style={{ background: bandBg, color: bandFg }}>
        <div>
          <div className="font-mono text-[9.5px] font-black tracking-[0.14em] opacity-65">
            {status === "ok" ? "VERIFIED" : status === "error" ? "INVALID" : `CODE ${filled}/6`}
          </div>
          <div className="text-[20px] font-black tracking-[-0.04em] leading-tight">
            {status === "ok" ? "Berhasil" : status === "error" ? "Coba lagi" : "Kode 6 Digit"}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {digits.map((d, i) => (
            <span
              key={i}
              className="w-2.5 h-2.5 rounded-full transition-all duration-200"
              style={{
                background: d ? (status === "ok" ? "#0A0A0D" : "#FFD63B") : "rgba(255,255,255,0.22)",
                transform: d ? "scale(1.18)" : "scale(1)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Punch-card Keycap Slots */}
      <div className="p-6">
        <div className="grid grid-cols-6 gap-2">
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
                  if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus();
                }}
                style={{ ["--d" as string]: `${i * 55}ms` }}
                className={`w-full h-14 rounded-[12px] text-center font-mono text-xl font-black tabular-nums focus:outline-none transition-all ${
                  status === "ok"
                    ? "bg-[#0A0A0D] text-[#FFD63B] da-wave"
                    : status === "error"
                      ? "bg-[#FF3B3B]/15 text-[#FF3B3B] border-b-4 border-[#FF3B3B]"
                      : d
                        ? isCream
                          ? "bg-[#0A0A0D] text-[#F4F0E8] da-key-pop"
                          : "bg-[#FFD63B] text-[#0A0A0D] da-key-pop"
                        : isCream
                          ? "bg-black/5 border-b-4 border-black/15 focus:border-[#FF3B3B]"
                          : "bg-white/10 border-b-4 border-white/15 focus:border-[#FFD63B]"
                }`}
              />
              {status === "idle" && activeIdx === i && !d && (
                <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-5 bg-[#FF3B3B] da-caret" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between text-[11px] font-bold">
          <span className={muted}>Cek inbox email kamu</span>
          <button
            type="button"
            onClick={() => {
              setDigits(["", "", "", "", "", ""]);
              setStatus("idle");
              refs.current[0]?.focus();
            }}
            className="underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B]"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   5. DexNewPassword — Minimal 3-Block Security Sheet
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

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/50" : "text-white/50";
  const okLen = p1.length >= 8;
  const okNum = /\d/.test(p1);
  const okMatch = p1.length > 0 && p1 === p2;
  const ready = okLen && okNum && okMatch;

  const blocks = [
    { code: "8+ CHAR", ok: okLen },
    { code: "NUMBER", ok: okNum },
    { code: "MATCH", ok: okMatch },
  ];

  return (
    <div className={`w-full max-w-[400px] rounded-[24px] overflow-hidden da-card-in ${isCream ? "da-paper" : "da-carbon"} ${className}`}>
      <style>{AUTH_CSS}</style>

      {/* Top 3-Block Status Bar */}
      <div className="grid grid-cols-3 h-9 font-mono text-[9.5px] font-black tracking-[0.12em]">
        {blocks.map((b, i) => (
          <div
            key={b.code}
            className={`flex items-center justify-center transition-colors duration-200 ${i < 2 ? "border-r border-black/10" : ""}`}
            style={{
              background: b.ok ? (ready ? "#FFD63B" : "#0A0A0D") : isCream ? "rgba(10,10,13,0.06)" : "rgba(255,255,255,0.06)",
              color: b.ok ? (ready ? "#0A0A0D" : "#FFD63B") : isCream ? "rgba(10,10,13,0.4)" : "rgba(255,255,255,0.35)",
            }}
          >
            {b.ok ? "✓ " : ""}
            {b.code}
          </div>
        ))}
      </div>

      <div className="p-6 sm:p-7">
        {done ? (
          <div className="py-4 space-y-4 da-pop">
            <h2 className="text-[24px] font-black tracking-[-0.04em] leading-none">Diperbarui</h2>
            <p className={`text-[13.5px] font-medium ${muted}`}>Password baru aktif — silakan masuk kembali.</p>
            <button
              type="button"
              onClick={() => {
                setDone(false);
                setP1("");
                setP2("");
              }}
              className="text-xs font-black underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B]"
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
              onSubmit?.(p1);
            }}
            className="space-y-5"
          >
            <h2 className="text-[24px] font-black tracking-[-0.04em] leading-none">Password baru</h2>
            <div className="space-y-4">
              <div className="da-line-wrap">
                <input type="password" value={p1} onChange={(e) => setP1(e.target.value)} placeholder="Password baru" className={lineInputCls(isCream)} />
                <span className="da-line-bar" style={{ background: ready ? "#FFD63B" : "#FF3B3B" }} />
              </div>
              <div className="da-line-wrap">
                <input type="password" value={p2} onChange={(e) => setP2(e.target.value)} placeholder="Ulangi password" className={lineInputCls(isCream)} />
                <span className="da-line-bar" style={{ background: okMatch ? "#FFD63B" : "#FF3B3B" }} />
              </div>
            </div>
            <button
              type="submit"
              disabled={!ready}
              className="w-full h-[46px] rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-press disabled:opacity-40"
            >
              Simpan →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
