"use client";

import { useEffect, useState } from "react";
import { DexMascot } from "./DexMascot";

export type DexFormat = "Manga" | "Manhwa" | "Manhua" | "Web Novel" | "Light Novel" | "Buku";

interface DexAppSplashProps {
  /** Versi APK yang ditampilkan di boot splash */
  version?: string;
  /** Callback saat onboarding selesai beserta pilihan format user */
  onComplete?: (selectedFormats: DexFormat[]) => void;
  /** Render fullscreen fixed (default) atau inline preview card */
  fullscreen?: boolean;
  /** Mulai langsung dari step tertentu (berguna untuk preview/testing) */
  initialStep?: "splash" | 1 | 2 | 3 | "done";
  className?: string;
}

const FORMATS: DexFormat[] = [
  "Manga",
  "Manhwa",
  "Manhua",
  "Web Novel",
  "Light Novel",
  "Buku",
];

export function DexAppSplash({
  version = "v0.8.0",
  onComplete,
  fullscreen = true,
  initialStep = "splash",
  className = "",
}: DexAppSplashProps) {
  const [step, setStep] = useState<"splash" | 1 | 2 | 3 | "done">(initialStep);
  const [bootPhase, setBootPhase] = useState<0 | 1 | 2>(0);
  const [picked, setPicked] = useState<DexFormat[]>(["Manga", "Manhwa"]);

  // Auto rhythmic 3-cut boot splash matching DexKomik promo video pacing (~1.8s)
  useEffect(() => {
    if (step !== "splash") return;
    setBootPhase(0);
    const t1 = setTimeout(() => setBootPhase(1), 620);
    const t2 = setTimeout(() => setBootPhase(2), 1220);
    const t3 = setTimeout(() => setStep(1), 1920);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [step]);

  const toggleFormat = (fmt: DexFormat) => {
    setPicked((prev) =>
      prev.includes(fmt) ? prev.filter((x) => x !== fmt) : [...prev, fmt]
    );
  };

  const finish = () => {
    setStep("done");
    onComplete?.(picked.length ? picked : ["Manga"]);
  };

  const rootCls = [
    fullscreen
      ? "fixed inset-0 z-[9999] w-full h-dvh"
      : "relative w-[340px] h-[680px] rounded-[34px] border border-white/15",
    "overflow-hidden select-none flex flex-col justify-between font-sans",
    className,
  ].join(" ");

  /* -------- PHASE 0: 3-CUT BOOT SPLASH -------- */
  if (step === "splash") {
    if (bootPhase === 0) {
      return (
        <div className={`${rootCls} bg-[#F6F2EB] text-[#0A0A0D] items-center justify-center`}>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(10,10,13,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,13,0.06) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#0A0A0D]/15" />
          <div className="absolute top-1/2 left-0 right-0 h-px bg-[#0A0A0D]/15" />
          <div className="z-10">
            <DexMascot colorway="crimson" size={96} />
          </div>
          <span className="absolute bottom-10 font-mono text-xs font-bold tracking-[0.2em] text-[#0A0A0D]/45">
            DEXKOMIK.WEB.ID
          </span>
        </div>
      );
    }

    if (bootPhase === 1) {
      return (
        <div className={`${rootCls} bg-[#FF3B3B] text-white items-center justify-center`}>
          <svg viewBox="-65 -72 130 144" width="76" height="84" aria-hidden="true">
            <g transform="rotate(-6)">
              <path d="M -29 -32 L -25 -54 L -8 -38 Z" fill="#FFFFFF" />
              <path d="M 29 -32 L 25 -54 L 8 -38 Z" fill="#FFFFFF" />
              <rect x="-32" y="-42" width="64" height="88" rx="18" ry="18" fill="#FFFFFF" />
              <rect x="-15" y="-22" width="9" height="17" rx="4.5" fill="#FF3B3B" />
              <rect x="6" y="-22" width="9" height="17" rx="4.5" fill="#FF3B3B" />
            </g>
          </svg>
        </div>
      );
    }

    return (
      <div className={`${rootCls} bg-[#0A0A0D] text-[#F6F2EB] items-center justify-center`}>
        <div className="flex flex-col items-center">
          <DexMascot colorway="crimson" size={88} />
          <div className="mt-6 text-4xl font-black tracking-tighter leading-none">
            Dex<span className="text-[#FF3B3B]">Komik</span>
          </div>
          <span className="mt-2 font-mono text-xs tracking-[0.24em] text-white/45">
            ANDROID · {version.toUpperCase()}
          </span>
        </div>
      </div>
    );
  }

  /* -------- PHASE 1: ONBOARDING SLIDE 1 (CREAM) -------- */
  if (step === 1) {
    return (
      <div className={`${rootCls} bg-[#F6F2EB] text-[#0A0A0D] p-7`}>
        <div className="flex items-center justify-between font-mono text-xs font-bold tracking-[0.16em]">
          <span>01 / 03</span>
          <button onClick={() => setStep(3)} className="opacity-45 hover:opacity-100 cursor-pointer">
            LEWATI
          </button>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <div className="w-20 h-20 rounded-[22px] bg-[#FF3B3B] flex items-center justify-center mb-8">
            <DexMascot bare colorway="crimson" size={50} />
          </div>
          <h1 className="text-4xl font-black tracking-tighter leading-[0.98]">
            Baca cepat,<br />bersih, ringan.
          </h1>
          <p className="mt-4 text-sm font-medium text-[#0A0A0D]/65 leading-relaxed">
            Manga, manhwa, manhua, dan web novel Bahasa Indonesia dalam satu reader tanpa gangguan.
          </p>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-1.5 h-1">
            <div className="bg-[#0A0A0D]" />
            <div className="bg-[#0A0A0D]/15" />
            <div className="bg-[#0A0A0D]/15" />
          </div>
          <button
            onClick={() => setStep(2)}
            className="w-full py-3.5 bg-[#0A0A0D] text-[#F6F2EB] text-xs font-black uppercase tracking-[0.16em] cursor-pointer"
          >
            Lanjut →
          </button>
        </div>
      </div>
    );
  }

  /* -------- PHASE 2: ONBOARDING SLIDE 2 (CRIMSON) -------- */
  if (step === 2) {
    return (
      <div className={`${rootCls} bg-[#FF3B3B] text-white p-7`}>
        {/* Subtle parallel contour waves */}
        <svg
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          viewBox="0 0 360 720"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[0, 14, 28, 42, 56, 70].map((d) => (
            <path
              key={d}
              d={`M -20 ${120 + d} C 100 ${40 + d}, 240 ${240 + d}, 380 ${150 + d}`}
              fill="none"
              stroke="#F6F2EB"
              strokeWidth="1.5"
            />
          ))}
        </svg>

        <div className="relative z-10 flex items-center justify-between font-mono text-xs font-bold tracking-[0.16em]">
          <span>02 / 03</span>
          <button onClick={() => setStep(3)} className="opacity-70 hover:opacity-100 cursor-pointer">
            LEWATI
          </button>
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-center">
          <div className="w-20 h-20 rounded-[22px] bg-[#0A0A0D] flex items-center justify-center mb-8">
            <DexMascot bare colorway="dark" size={50} />
          </div>
          <h1 className="text-4xl font-black tracking-tighter leading-[0.98]">
            Lanjut dari<br />halaman terakhir.
          </h1>
          <p className="mt-4 text-sm font-medium text-white/80 leading-relaxed">
            Library, bookmark, dan progres baca otomatis tersinkron antara web dan aplikasi Android.
          </p>
        </div>

        <div className="relative z-10 space-y-5">
          <div className="grid grid-cols-3 gap-1.5 h-1">
            <div className="bg-white" />
            <div className="bg-white" />
            <div className="bg-white/30" />
          </div>
          <div className="grid grid-cols-[64px_1fr] gap-2">
            <button
              onClick={() => setStep(1)}
              className="py-3.5 border border-white/40 text-white text-xs font-bold cursor-pointer"
            >
              ←
            </button>
            <button
              onClick={() => setStep(3)}
              className="py-3.5 bg-[#0A0A0D] text-white text-xs font-black uppercase tracking-[0.16em] cursor-pointer"
            >
              Lanjut →
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* -------- PHASE 3: FORMAT PICKER (PITCH BLACK) -------- */
  if (step === 3) {
    return (
      <div className={`${rootCls} bg-[#0A0A0D] text-[#F6F2EB] p-7`}>
        <div className="flex items-center justify-between font-mono text-xs font-bold tracking-[0.16em] text-white/55">
          <span>03 / 03</span>
          <span>{picked.length} DIPILIH</span>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-3xl font-black tracking-tighter leading-[1.02]">
            Atur katalog<br />pertamamu.
          </h1>
          <p className="mt-2.5 text-xs text-white/55">Pilih format yang paling sering kamu baca.</p>

          <div className="mt-7 grid grid-cols-2 border-t border-l border-white/15">
            {FORMATS.map((fmt) => {
              const on = picked.includes(fmt);
              return (
                <button
                  key={fmt}
                  onClick={() => toggleFormat(fmt)}
                  className={[
                    "py-5 px-4 border-r border-b border-white/15 text-left transition cursor-pointer flex items-center justify-between",
                    on ? "bg-[#FF3B3B] text-[#0A0A0D]" : "bg-transparent text-white/80 hover:bg-white/5",
                  ].join(" ")}
                >
                  <span className="text-sm font-black tracking-tight">{fmt}</span>
                  <span className="font-mono text-xs font-bold">{on ? "✓" : "+"}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-1.5 h-1">
            <div className="bg-[#FF3B3B]" />
            <div className="bg-[#FF3B3B]" />
            <div className="bg-[#FF3B3B]" />
          </div>
          <div className="grid grid-cols-[64px_1fr] gap-2">
            <button
              onClick={() => setStep(2)}
              className="py-3.5 border border-white/25 text-white text-xs font-bold cursor-pointer"
            >
              ←
            </button>
            <button
              onClick={finish}
              className="py-3.5 bg-[#FFD63B] text-[#0A0A0D] text-xs font-black uppercase tracking-[0.16em] cursor-pointer"
            >
              Mulai Baca →
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* -------- DONE STATE -------- */
  return (
    <div className={`${rootCls} bg-[#0A0A0D] text-[#F6F2EB] p-7 items-center justify-center text-center`}>
      <DexMascot expression="wink" colorway="crimson" size={92} />
      <h2 className="mt-6 text-2xl font-black tracking-tight">Siap baca!</h2>
      <p className="mt-2 font-mono text-xs tracking-wider text-white/50">
        {(picked.length ? picked : ["Manga"]).join(" · ").toUpperCase()}
      </p>
      <button
        onClick={() => setStep("splash")}
        className="mt-7 px-5 py-2.5 border border-white/25 text-xs font-bold uppercase tracking-wider cursor-pointer hover:border-[#FF3B3B]"
      >
        ↻ Replay Splash
      </button>
    </div>
  );
}
