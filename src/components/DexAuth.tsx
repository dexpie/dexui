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
  @keyframes da-pulse-soft { 0%,100%{opacity:.5;transform:scale(1)} 50%{opacity:.9;transform:scale(1.08)} }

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
  .da-pulse-soft { animation:da-pulse-soft 2.2s ease-in-out infinite; }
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
    .da-shake,.da-card-in,.da-enter,.da-pop,.da-hop,.da-breath,.da-slide,.da-roll,.da-stamp,.da-ring,.da-spin,.da-spin-slow,.da-check-draw,.da-slot-flip,.da-wave-gold,.da-domino-shake,.da-plane-fly,.da-confetti,.da-seg-pop,.da-caret,.da-pulse-soft,.da-btn-sweep::after { animation:none!important; }
  }
`;

const CONFETTI_SPECS = [
  { x: "-64px", y: "-46px", r: "-35deg", c: "#FF3B3B", s: 8, round: true },
  { x: "66px",  y: "-42px", r: "40deg",  c: "#FFD63B", s: 7, round: false },
  { x: "-48px", y: "-72px", r: "25deg",  c: "#FFD63B", s: 6, round: false },
  { x: "44px",  y: "-68px", r: "-50deg", c: "#0A0A0D", s: 7, round: true },
  { x: "-76px", y: "-8px",  r: "60deg",  c: "#0A0A0D", s: 6, round: false },
  { x: "78px",  y: "-6px",  r: "-30deg", c: "#FF3B3B", s: 8, round: true },
  { x: "-18px", y: "-82px", r: "15deg",  c: "#FF3B3B", s: 6, round: false },
  { x: "20px",  y: "-78px", r: "-20deg", c: "#FFD63B", s: 7, round: true },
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

/** Subtle pointer-reactive 3D card tilt */
function useCardTilt() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 5.2, ry: px * 5.2 });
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
      ? "w-full px-4 py-3 rounded-[16px] bg-white/85 text-[#0A0A0D] border-2 border-[#FF3B3B] text-[13.5px] font-semibold focus:outline-none placeholder:text-[#0A0A0D]/40"
      : "w-full px-4 py-3 rounded-[16px] bg-[#191922] text-[#F4F0E8] border-2 border-[#FF3B3B] text-[13.5px] font-semibold focus:outline-none placeholder:text-white/30";
  }
  return isCream
    ? "w-full px-4 py-3 rounded-[16px] bg-white/80 text-[#0A0A0D] border border-black/15 focus:border-[#0A0A0D] text-[13.5px] font-semibold focus:outline-none transition-colors placeholder:text-[#0A0A0D]/40"
    : "w-full px-4 py-3 rounded-[16px] bg-[#191922] text-[#F4F0E8] border border-white/15 focus:border-[#FF3B3B] text-[13.5px] font-semibold focus:outline-none transition-colors placeholder:text-white/30";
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
   1. DexLoginCard — Reactive Mascot w/ Covering Paws & Morph CTA
   ========================================================= */
export function DexLoginCard({
  tone = "cream",
  onSubmit,
  onForgot,
  onRegister,
  className = "",
}: {
  tone?: DexCardTone;
  onSubmit?: (data: { email: string; password: string }) => void;
  onForgot?: () => void;
  onRegister?: () => void;
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [focus, setFocus] = useState<"none" | "email" | "password">("none");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [shakeKey, setShakeKey] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const cardTilt = useCardTilt();

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";
  const eyeX = focus === "email" ? Math.min(6, Math.max(-5, -5 + email.length * 0.45)) : 0;
  const covering = focus === "password" && !showPwd;
  const peeking = focus === "password" && showPwd;

  const mascotExpr =
    status === "done"
      ? "wink"
      : error
        ? "confused"
        : covering
          ? "sleepy"
          : peeking
            ? "wink"
            : "normal";

  const pawColor = status === "done" ? "#0A0A0D" : isCream ? "#110909" : "#0A0A0D";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Isi email & password dulu ya.");
      setShakeKey((k) => k + 1);
      return;
    }
    setError("");
    setStatus("loading");
    setTimeout(() => {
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
      className={`relative w-full max-w-[390px] pt-12 ${error ? "da-shake" : "da-card-in"} ${className}`}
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
          {/* Left & Right paws covering eyes on hidden password */}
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
              className={`text-[12px] font-bold underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B] ${muted}`}
            >
              Daftar
            </button>
          )}
        </div>
        <p className={`mt-1.5 text-[12.5px] font-medium da-enter ${muted}`} style={{ ["--d" as string]: "80ms" }}>
          {status === "done"
            ? "Sesi aktif — lanjut baca chapter terakhir."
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
              }}
              className="px-5 py-2 rounded-full bg-[#0A0A0D] text-[#F4F0E8] text-xs font-bold cursor-pointer da-tactile da-btn-sweep"
            >
              Ulang demo
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-3.5">
            <div className="da-enter" style={{ ["--d" as string]: "120ms" }}>
              <label className={`block text-[11px] font-bold mb-1.5 ${muted}`}>Email atau username</label>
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
                  placeholder="kamu@dexkomik.web.id"
                  className={fieldCls(isCream, Boolean(error && !email.trim()))}
                />
                <span className="da-beam bg-[#FF3B3B]" />
              </div>
            </div>

            <div className="da-enter" style={{ ["--d" as string]: "170ms" }}>
              <div className="flex items-center justify-between mb-1.5">
                <label className={`text-[11px] font-bold ${muted}`}>Password</label>
                {onForgot && (
                  <button
                    type="button"
                    onClick={onForgot}
                    className={`text-[11px] font-semibold cursor-pointer hover:text-[#FF3B3B] ${muted}`}
                  >
                    Lupa?
                  </button>
                )}
              </div>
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
                  placeholder="••••••••"
                  className={`${fieldCls(isCream, Boolean(error && !password.trim()))} pr-16`}
                />
                <span className="da-beam bg-[#FF3B3B]" />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className={`absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer da-tactile ${
                    isCream ? "hover:bg-black/10 text-[#0A0A0D]/70" : "hover:bg-white/10 text-white/70"
                  }`}
                >
                  {showPwd ? "Tutup" : "Lihat"}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-[11.5px] font-bold text-[#FF3B3B] da-slide">{error}</div>
            )}

            <div className="flex justify-center pt-1 da-enter" style={{ ["--d" as string]: "220ms" }}>
              <button
                type="submit"
                disabled={status === "loading"}
                className="group h-[46px] rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-tactile da-btn-sweep flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-90"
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

            <div className="pt-2 flex items-center gap-2 da-enter" style={{ ["--d" as string]: "270ms" }}>
              <button
                type="button"
                className={`flex-1 py-2.5 rounded-full text-[12px] font-bold cursor-pointer da-tactile ${
                  isCream ? "bg-black/5 hover:bg-[#0A0A0D] hover:text-[#F4F0E8]" : "bg-white/10 hover:bg-[#F4F0E8] hover:text-[#0A0A0D]"
                }`}
              >
                Google
              </button>
              <button
                type="button"
                className={`flex-1 py-2.5 rounded-full text-[12px] font-bold cursor-pointer da-tactile ${
                  isCream ? "bg-black/5 hover:bg-[#5865F2] hover:text-white" : "bg-white/10 hover:bg-[#5865F2] hover:text-white"
                }`}
              >
                Discord
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

/* =========================================================
   2. DexRegisterCard — Swatch Pulse Halo & Bouncing Strength Meter
   ========================================================= */
const AVATAR_CHOICES: { key: "crimson" | "yellow" | "cream" | "dark"; hex: string }[] = [
  { key: "crimson", hex: "#FF3B3B" },
  { key: "yellow",  hex: "#FFD63B" },
  { key: "cream",   hex: "#F4F0E8" },
  { key: "dark",    hex: "#1E1E26" },
];

export function DexRegisterCard({
  tone = "cream",
  onSubmit,
  onLogin,
  className = "",
}: {
  tone?: DexCardTone;
  onSubmit?: (data: { username: string; email: string; password: string; avatar: string }) => void;
  onLogin?: () => void;
  className?: string;
}) {
  const [avatar, setAvatar] = useState<"crimson" | "yellow" | "cream" | "dark">("crimson");
  const [hopKey, setHopKey] = useState(0);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const cardTilt = useCardTilt();

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";
  const score = getPwdScore(password);
  const curHex = AVATAR_CHOICES.find((c) => c.key === avatar)?.hex || "#FF3B3B";

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !email.trim() || score < 2) return;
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
        <div className="flex items-baseline justify-between gap-2 da-enter" style={{ ["--d" as string]: "40ms" }}>
          <h2 className="text-[24px] font-black tracking-[-0.03em] leading-none">
            {done ? "Akun siap!" : "Buat akun"}
          </h2>
          {onLogin && !done && (
            <button type="button" onClick={onLogin} className={`text-[12px] font-bold underline underline-offset-4 cursor-pointer hover:text-[#FF3B3B] ${muted}`}>
              Masuk
            </button>
          )}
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
              }}
              className="mt-1 px-5 py-2 rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-xs font-bold cursor-pointer da-tactile da-btn-sweep"
            >
              Ulang demo
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-3.5">
            <div className="flex items-center justify-between gap-3 da-enter" style={{ ["--d" as string]: "90ms" }}>
              <span className={`text-[11px] font-bold ${muted}`}>Warna avatar</span>
              <div className="flex items-center gap-2">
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
                      className="relative w-6 h-6 rounded-full cursor-pointer da-tactile"
                      style={{
                        background: c.hex,
                        border: active ? "2.5px solid #FF3B3B" : "1px solid rgba(128,128,136,0.4)",
                        transform: active ? "scale(1.22)" : "scale(1)",
                      }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 da-enter" style={{ ["--d" as string]: "140ms" }}>
              <div className="da-field-wrap">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="@username"
                  className={fieldCls(isCream)}
                />
                <span className="da-beam" style={{ background: curHex === "#F4F0E8" ? "#0A0A0D" : curHex }} />
              </div>
              <div className="da-field-wrap">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@kamu.id"
                  className={fieldCls(isCream)}
                />
                <span className="da-beam" style={{ background: curHex === "#F4F0E8" ? "#0A0A0D" : curHex }} />
              </div>
            </div>

            <div className="da-enter" style={{ ["--d" as string]: "190ms" }}>
              <div className="da-field-wrap">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Buat password (min. 6 karakter)"
                  className={fieldCls(isCream)}
                />
                <span className="da-beam" style={{ background: score === 4 ? "#FFD63B" : "#FF3B3B" }} />
              </div>
              <div className="mt-2.5 flex items-center gap-2">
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

            <button
              type="submit"
              className="group w-full py-3 rounded-full bg-[#0A0A0D] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-tactile da-btn-sweep hover:bg-[#FF3B3B] flex items-center justify-center gap-2 da-enter"
              style={!isCream ? { background: "#FF3B3B", color: "#F4F0E8", ["--d" as string]: "240ms" } : { ["--d" as string]: "240ms" }}
            >
              <span>Buat akun</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

/* =========================================================
   3. DexResetPassword — Paper Plane Launch & SVG Countdown Ring
   ========================================================= */
export function DexResetPassword({
  tone = "cream",
  onSend,
  className = "",
}: {
  tone?: DexCardTone;
  onSend?: (email: string) => void;
  className?: string;
}) {
  const [step, setStep] = useState<"form" | "sending" | "sent">("form");
  const [email, setEmail] = useState("");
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

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || step === "sending") return;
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
        <form onSubmit={send} className="da-slide">
          <div className="relative w-14 h-14 mb-4 flex items-center justify-center">
            <svg viewBox="0 0 56 56" width="56" height="56" className="absolute inset-0 da-spin-slow">
              <circle cx="28" cy="28" r="25" fill="none" stroke="#FF3B3B" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.55" />
            </svg>
            <div className="w-11 h-11 rounded-full bg-[#FFD63B] grid place-items-center da-breath">
              <DexMascot bare size={24} colorway="yellow" expression={step === "sending" ? "wink" : "normal"} />
            </div>
          </div>
          <h2 className="text-[22px] font-black tracking-[-0.03em] leading-tight da-enter" style={{ ["--d" as string]: "60ms" }}>
            Reset password
          </h2>
          <p className={`mt-1.5 text-[12.5px] leading-relaxed da-enter ${muted}`} style={{ ["--d" as string]: "100ms" }}>
            Masukkan email akunmu, kami kirim tautan pemulihan dalam beberapa detik.
          </p>
          <div className="mt-5 da-field-wrap da-enter" style={{ ["--d" as string]: "140ms" }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="kamu@dexkomik.web.id"
              className={fieldCls(isCream)}
            />
            <span className="da-beam bg-[#FF3B3B]" />
          </div>
          <button
            type="submit"
            className="mt-3.5 w-full py-3 rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-tactile da-btn-sweep hover:opacity-95 flex items-center justify-center gap-2 da-enter"
            style={{ ["--d" as string]: "190ms" }}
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
              onClick={() => setStep("form")}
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

          {/* Animated readiness strip */}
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
              <input
                type="password"
                value={p1}
                onChange={(e) => setP1(e.target.value)}
                placeholder="Password baru"
                className={fieldCls(isCream)}
              />
              <span className="da-beam" style={{ background: ready ? "#FFD63B" : "#FF3B3B" }} />
            </div>
            <div className="da-field-wrap">
              <input
                type="password"
                value={p2}
                onChange={(e) => setP2(e.target.value)}
                placeholder="Ulangi password"
                className={fieldCls(isCream)}
              />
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
