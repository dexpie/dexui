"use client";

import { useEffect, useRef, useState } from "react";
import { DexMascot } from "./DexMascot";
import type { DexCardTone } from "./DexComicKit";

const AUTH_CSS = `
  .da-paper { background:#F4F0E8; color:#0A0A0D; background-image:radial-gradient(rgba(10,10,13,.055) 1px,transparent 0); background-size:7px 7px; }
  .da-carbon { background:#111116; color:#F4F0E8; box-shadow:inset 0 1px 0 rgba(255,255,255,.075),0 0 0 1px rgba(255,255,255,.08); }
  @keyframes da-shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(7px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(3px)} }
  @keyframes da-pop { 0%{transform:scale(.84);opacity:0} 60%{transform:scale(1.06);opacity:1} 100%{transform:scale(1);opacity:1} }
  @keyframes da-slide { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  @keyframes da-stamp { 0%{opacity:0;transform:scale(1.9) rotate(-20deg)} 60%{opacity:1;transform:scale(.94) rotate(-4deg)} 100%{opacity:1;transform:scale(1) rotate(-6deg)} }
  @keyframes da-ring { 0%{transform:scale(.88);opacity:.85} 100%{transform:scale(1.42);opacity:0} }
  @keyframes da-spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
  .da-shake { animation:da-shake .38s cubic-bezier(.36,.07,.19,.97); }
  .da-pop { animation:da-pop .34s cubic-bezier(.34,1.56,.64,1) both; }
  .da-slide { animation:da-slide .32s cubic-bezier(.22,1,.36,1) both; }
  .da-stamp { animation:da-stamp .36s cubic-bezier(.34,1.56,.64,1) both; }
  .da-ring { animation:da-ring .62s cubic-bezier(.22,1,.36,1) forwards; }
  .da-spin { animation:da-spin .75s linear infinite; }
  .da-tactile { transition:transform .15s cubic-bezier(.22,1,.36,1), background-color .2s, color .2s, border-color .2s; }
  .da-tactile:active { transform:scale(.965); }
  @media (prefers-reduced-motion:reduce) { .da-shake,.da-pop,.da-slide,.da-stamp,.da-ring,.da-spin { animation:none!important; } }
`;

function fieldCls(isCream: boolean, error?: boolean) {
  if (error) {
    return isCream
      ? "w-full px-4 py-3 rounded-[16px] bg-white/80 text-[#0A0A0D] border-2 border-[#FF3B3B] text-[13.5px] font-semibold focus:outline-none placeholder:text-[#0A0A0D]/40"
      : "w-full px-4 py-3 rounded-[16px] bg-[#191922] text-[#F4F0E8] border-2 border-[#FF3B3B] text-[13.5px] font-semibold focus:outline-none placeholder:text-white/30";
  }
  return isCream
    ? "w-full px-4 py-3 rounded-[16px] bg-white/75 text-[#0A0A0D] border border-black/15 focus:border-[#0A0A0D] text-[13.5px] font-semibold focus:outline-none transition-colors placeholder:text-[#0A0A0D]/40"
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
   1. DexLoginCard — Reactive Mascot Sign-In Sheet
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

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";
  const eyeX = focus === "email" ? Math.min(6, Math.max(-5, -5 + email.length * 0.45)) : 0;

  const mascotExpr =
    status === "done"
      ? "wink"
      : error
        ? "confused"
        : focus === "password" && !showPwd
          ? "sleepy"
          : focus === "password" && showPwd
            ? "wink"
            : "normal";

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
      onSubmit?.({ email, password });
    }, 650);
  };

  return (
    <div key={shakeKey} className={`relative w-full max-w-[390px] pt-10 ${error ? "da-shake" : ""} ${className}`}>
      <style>{AUTH_CSS}</style>

      {/* Reactive peeking mascot */}
      <div className="absolute left-8 top-0 h-14 overflow-hidden flex items-end pointer-events-none">
        <div
          className="-mb-2.5"
          style={{
            transform:
              status === "done"
                ? "translateY(-4px) scale(1.06)"
                : focus === "password" && !showPwd
                  ? "translateY(4px) rotate(4deg)"
                  : `translateX(${eyeX * 0.6}px)`,
            transition: "transform 0.28s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          <DexMascot
            bare
            size={54}
            colorway={status === "done" ? "yellow" : isCream ? "crimson" : "cream"}
            expression={mascotExpr}
            eyeOffset={{ x: eyeX, y: focus === "email" ? 2 : 0 }}
            tilt={focus === "password" && !showPwd ? 10 : 6}
          />
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className={`relative rounded-[32px] p-7 ${isCream ? "da-paper" : "da-carbon"}`}
      >
        <div className="flex items-baseline justify-between gap-2">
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
        <p className={`mt-1.5 text-[12.5px] font-medium ${muted}`}>
          {status === "done"
            ? "Sesi aktif — lanjut baca chapter terakhir."
            : "Lanjutkan bookmark & riwayat baca DexKomik."}
        </p>

        {status === "done" ? (
          <div className="mt-6 flex flex-col items-center gap-4 py-3 da-pop">
            <div className="relative w-14 h-14 rounded-full bg-[#FFD63B] text-[#0A0A0D] grid place-items-center text-2xl font-black">
              <span className="absolute inset-0 rounded-full border-2 border-[#FFD63B] da-ring" />
              ✓
            </div>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setPassword("");
              }}
              className="px-5 py-2 rounded-full bg-[#0A0A0D] text-[#F4F0E8] text-xs font-bold cursor-pointer da-tactile"
            >
              Ulang demo
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-3.5">
            <div>
              <label className={`block text-[11px] font-bold mb-1.5 ${muted}`}>Email atau username</label>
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
            </div>

            <div>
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
                  className={`${fieldCls(isCream, Boolean(error && !password.trim()))} pr-16`}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className={`absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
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

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-1 w-full py-3 rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-tactile flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-[#F4F0E8]/40 border-t-[#F4F0E8] da-spin" />
                  <span>Memeriksa...</span>
                </>
              ) : (
                <span>Masuk</span>
              )}
            </button>

            <div className="pt-2 flex items-center gap-2">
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
   2. DexRegisterCard — Sign-Up w/ Mascot Picker & Strength Bar
   ========================================================= */
const AVATAR_CHOICES: { key: "crimson" | "yellow" | "cream" | "dark"; hex: string }[] = [
  { key: "crimson", hex: "#FF3B3B" },
  { key: "yellow",  hex: "#FFD63B" },
  { key: "cream",   hex: "#F4F0E8" },
  { key: "dark",    hex: "#0A0A0D" },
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
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";
  const score = getPwdScore(password);

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !email.trim() || score < 2) return;
    setDone(true);
    onSubmit?.({ username, email, password, avatar });
  };

  return (
    <div className={`relative w-full max-w-[400px] pt-10 ${className}`}>
      <style>{AUTH_CSS}</style>
      <div className="absolute left-8 top-0 h-14 overflow-hidden flex items-end pointer-events-none">
        <div className="-mb-2.5 transition-transform duration-300" style={{ transform: done ? "translateY(-4px) scale(1.06)" : "none" }}>
          <DexMascot bare size={54} colorway={avatar} expression={done ? "wink" : "normal"} />
        </div>
      </div>

      <form onSubmit={handle} className={`rounded-[32px] p-7 ${isCream ? "da-paper" : "da-carbon"}`}>
        <div className="flex items-baseline justify-between gap-2">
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
          <div className="mt-5 flex flex-col items-center text-center gap-3 py-3 da-pop">
            <div className="px-3.5 py-1.5 rounded-full bg-[#0A0A0D] text-[#FFD63B] font-mono text-xs font-black">
              @{username || "reader"}
            </div>
            <p className={`text-[13px] font-medium ${muted}`}>Selamat datang di DexKomik.</p>
            <button
              type="button"
              onClick={() => {
                setDone(false);
                setPassword("");
              }}
              className="mt-1 px-5 py-2 rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-xs font-bold cursor-pointer da-tactile"
            >
              Ulang demo
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-3.5">
            {/* Starter mascot colorway picker */}
            <div className="flex items-center justify-between gap-3">
              <span className={`text-[11px] font-bold ${muted}`}>Warna avatar</span>
              <div className="flex items-center gap-2">
                {AVATAR_CHOICES.map((c) => {
                  const active = avatar === c.key;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setAvatar(c.key)}
                      aria-label={c.key}
                      className="w-6 h-6 rounded-full cursor-pointer transition-transform da-tactile"
                      style={{
                        background: c.hex,
                        border: active ? "2.5px solid #FF3B3B" : "1px solid rgba(128,128,136,0.35)",
                        transform: active ? "scale(1.2)" : "scale(1)",
                      }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="@username"
                className={fieldCls(isCream)}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@kamu.id"
                className={fieldCls(isCream)}
              />
            </div>

            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Buat password (min. 6 karakter)"
                className={fieldCls(isCream)}
              />
              {/* 4-segment strength bar */}
              <div className="mt-2.5 flex items-center gap-2">
                <div className="flex-1 grid grid-cols-4 gap-1.5 h-1.5">
                  {[1, 2, 3, 4].map((n) => (
                    <span
                      key={n}
                      className="rounded-full transition-colors duration-200"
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
                      }}
                    />
                  ))}
                </div>
                <span className={`font-mono text-[10px] font-bold w-14 text-right ${muted}`}>
                  {PWD_LABELS[score] || "—"}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#0A0A0D] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-tactile hover:bg-[#FF3B3B]"
              style={!isCream ? { background: "#FF3B3B", color: "#F4F0E8" } : undefined}
            >
              Buat akun
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

/* =========================================================
   3. DexResetPassword — 2-Step Morphing Reset Flow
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
  const [step, setStep] = useState<"form" | "sent">("form");
  const [email, setEmail] = useState("");
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStep("sent");
    setCooldown(60);
    onSend?.(email);
  };

  return (
    <div className={`w-full max-w-[390px] rounded-[32px] p-7 ${isCream ? "da-paper" : "da-carbon"} ${className}`}>
      <style>{AUTH_CSS}</style>
      {step === "form" ? (
        <form onSubmit={send} className="da-slide">
          <div className="w-12 h-12 rounded-full bg-[#FFD63B] grid place-items-center mb-4">
            <DexMascot bare size={26} colorway="yellow" expression="normal" />
          </div>
          <h2 className="text-[22px] font-black tracking-[-0.03em] leading-tight">
            Reset password
          </h2>
          <p className={`mt-1.5 text-[12.5px] leading-relaxed ${muted}`}>
            Masukkan email akunmu, kami kirim tautan pemulihan dalam beberapa detik.
          </p>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="kamu@dexkomik.web.id"
            className={`mt-5 ${fieldCls(isCream)}`}
          />
          <button
            type="submit"
            className="mt-3.5 w-full py-3 rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-tactile hover:opacity-90"
          >
            Kirim tautan
          </button>
        </form>
      ) : (
        <div className="text-center py-2 da-pop">
          <div className="relative mx-auto w-14 h-14 rounded-full bg-[#0A0A0D] text-[#FFD63B] grid place-items-center text-xl font-black mb-4">
            <span className="absolute inset-0 rounded-full border-2 border-[#FFD63B] da-ring" />
            ✓
          </div>
          <h2 className="text-[22px] font-black tracking-[-0.03em]">Cek inbox kamu</h2>
          <div className={`mt-2 inline-block px-3 py-1 rounded-full font-mono text-[11px] font-bold ${isCream ? "bg-black/10" : "bg-white/10"}`}>
            {email}
          </div>
          <div className="mt-5 flex items-center justify-center gap-4 text-xs font-bold">
            <button
              type="button"
              disabled={cooldown > 0}
              onClick={() => setCooldown(60)}
              className="underline underline-offset-4 cursor-pointer disabled:opacity-40 hover:text-[#FF3B3B]"
            >
              {cooldown > 0 ? `Kirim ulang (${cooldown}d)` : "Kirim ulang"}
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
   4. DexOtpVerify — Tactile 6-Digit Rounded Code Slots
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
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const isCream = tone === "cream";
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";

  const evaluate = (next: string[]) => {
    if (next.every((d) => d !== "")) {
      const code = next.join("");
      if (code === "000000") {
        setStatus("error");
      } else {
        setStatus("ok");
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
    const chars = clean.slice(0, 6 - idx).split("");
    chars.forEach((ch, off) => {
      next[idx + off] = ch;
    });
    setDigits(next);
    const focusIdx = Math.min(5, idx + chars.length);
    refs.current[focusIdx]?.focus();
    evaluate(next);
  };

  return (
    <div className={`w-full max-w-[390px] rounded-[32px] p-7 text-center ${isCream ? "da-paper" : "da-carbon"} ${status === "error" ? "da-shake" : ""} ${className}`}>
      <style>{AUTH_CSS}</style>
      <div className="mx-auto mb-3 inline-flex">
        <DexMascot
          bare
          size={44}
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
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={d}
            onChange={(e) => setAt(i, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !digits[i] && i > 0) {
                refs.current[i - 1]?.focus();
              }
            }}
            className={`h-12 rounded-[16px] text-center text-lg font-black tabular-nums focus:outline-none transition-all ${
              status === "ok"
                ? "bg-[#FFD63B] text-[#0A0A0D] da-pop"
                : status === "error"
                  ? "border-2 border-[#FF3B3B] bg-white/80 text-[#FF3B3B]"
                  : d
                    ? isCream
                      ? "bg-[#0A0A0D] text-[#F4F0E8] da-pop"
                      : "bg-[#FF3B3B] text-[#F4F0E8] da-pop"
                    : isCream
                      ? "bg-white/75 border border-black/15 focus:border-[#0A0A0D]"
                      : "bg-[#191922] border border-white/15 focus:border-[#FF3B3B]"
            }`}
          />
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
   5. DexNewPassword — Live Pill Checklist & Match Guard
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
  const muted = isCream ? "text-[#0A0A0D]/55" : "text-white/55";
  const okLen = p1.length >= 8;
  const okNum = /\d/.test(p1);
  const okMatch = p1.length > 0 && p1 === p2;
  const ready = okLen && okNum && okMatch;

  const rules = [
    { label: "8+ karakter", ok: okLen },
    { label: "Ada angka", ok: okNum },
    { label: "Cocok", ok: okMatch },
  ];

  return (
    <div className={`w-full max-w-[390px] rounded-[32px] p-7 ${isCream ? "da-paper" : "da-carbon"} ${className}`}>
      <style>{AUTH_CSS}</style>
      {done ? (
        <div className="text-center py-3 da-pop">
          <div className="mx-auto w-14 h-14 rounded-full bg-[#FFD63B] text-[#0A0A0D] grid place-items-center text-2xl font-black mb-3">
            ✓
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
            className="mt-5 px-6 py-2.5 rounded-full bg-[#0A0A0D] text-[#F4F0E8] text-xs font-bold cursor-pointer da-tactile"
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
        >
          <h2 className="text-[22px] font-black tracking-[-0.03em]">Password baru</h2>
          <p className={`mt-1 text-[12.5px] ${muted}`}>Pilih kombinasi yang mudah kamu ingat.</p>

          <div className="mt-4 space-y-3">
            <input
              type="password"
              value={p1}
              onChange={(e) => setP1(e.target.value)}
              placeholder="Password baru"
              className={fieldCls(isCream)}
            />
            <input
              type="password"
              value={p2}
              onChange={(e) => setP2(e.target.value)}
              placeholder="Ulangi password"
              className={fieldCls(isCream)}
            />
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {rules.map((r) => (
              <span
                key={r.label}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all duration-200"
                style={{
                  background: r.ok ? "#0A0A0D" : isCream ? "rgba(10,10,13,0.08)" : "rgba(244,240,232,0.1)",
                  color: r.ok ? "#FFD63B" : undefined,
                  opacity: r.ok ? 1 : 0.55,
                }}
              >
                <span>{r.ok ? "✓" : "·"}</span>
                <span>{r.label}</span>
              </span>
            ))}
          </div>

          <button
            type="submit"
            disabled={!ready}
            className="mt-5 w-full py-3 rounded-full bg-[#FF3B3B] text-[#F4F0E8] text-[13.5px] font-black cursor-pointer da-tactile disabled:opacity-40"
          >
            Simpan password
          </button>
        </form>
      )}
    </div>
  );
}
