"use client";

import { useEffect, useRef, useState } from "react";

export type DexExpression = "normal" | "wink" | "sleepy" | "confused" | "upsideDown";
export type DexColorway = "crimson" | "dark" | "cream" | "yellow";

export const DEX_COLORWAYS: Record<DexColorway, { box: string; body: string; eye: string }> = {
  crimson: { box: "#FF3B3B", body: "#110909", eye: "#F6F2EB" },
  dark:    { box: "#141418", body: "#F6F2EB", eye: "#0A0A0D" },
  cream:   { box: "#F6F2EB", body: "#0A0A0D", eye: "#F6F2EB" },
  yellow:  { box: "#FFD63B", body: "#0A0A0D", eye: "#FFD63B" },
};

interface DexMascotProps {
  expression?: DexExpression;
  colorway?: DexColorway;
  /** Render hanya siluet maskot tanpa rounded-square background */
  bare?: boolean;
  /** Ukuran box (atau siluet jika bare=true) dalam px */
  size?: number;
  tilt?: number;
  cursorTracking?: boolean;
  className?: string;
}

export function DexMascot({
  expression = "normal",
  colorway = "crimson",
  bare = false,
  size = 96,
  tilt = 8,
  cursorTracking = false,
  className = "",
}: DexMascotProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [eye, setEye] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!cursorTracking) {
      setEye({ x: 0, y: 0 });
      return;
    }
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const strength = Math.min(1, dist / 240);
      setEye({
        x: (dx / dist) * 6 * strength,
        y: (dy / dist) * 4 * strength,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [cursorTracking]);

  const cw = DEX_COLORWAYS[colorway];
  const rot = expression === "upsideDown" ? 180 : tilt;
  const ey = expression === "upsideDown" ? -12 : -22;
  const leftH = expression === "sleepy" ? 7 : 17;
  const rightH = expression === "wink" ? 5 : expression === "sleepy" ? 7 : 17;
  const leftY = expression === "sleepy" ? -17 : ey;
  const rightY = expression === "wink" ? -16 : expression === "sleepy" ? -17 : ey;
  const svgSize = bare ? size : Math.round(size * 0.62);

  const svg = (
    <svg
      viewBox="-65 -72 130 144"
      width={svgSize}
      height={Math.round(svgSize * 1.1)}
      aria-hidden="true"
    >
      {expression === "confused" && (
        <style>{`
          @keyframes dx-look { 0%,100%{transform:translate(0,0)} 25%,40%{transform:translate(-6px,-1px)} 60%,75%{transform:translate(6px,-1px)} }
          .dx-look { animation: dx-look 2.6s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) { .dx-look { animation: none; } }
        `}</style>
      )}
      <g transform={`rotate(${rot})`}>
        <path d="M -29 -32 L -25 -54 L -8 -38 Z" fill={cw.body} />
        <path d="M 29 -32 L 25 -54 L 8 -38 Z" fill={cw.body} />
        <rect x="-32" y="-42" width="64" height="88" rx="18" ry="18" fill={cw.body} />
        <g transform={`translate(${eye.x}, ${eye.y})`}>
          <g className={expression === "confused" ? "dx-look" : ""}>
            <rect x="-15" y={leftY} width="9" height={leftH} rx="4.5" fill={cw.eye} />
            <rect x="6" y={rightY} width="9" height={rightH} rx="4.5" fill={cw.eye} />
          </g>
        </g>
      </g>
    </svg>
  );

  if (bare) {
    return (
      <div ref={ref} className={`inline-flex items-center justify-center ${className}`}>
        {svg}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`inline-flex items-center justify-center ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.25),
        background: cw.box,
      }}
    >
      {svg}
    </div>
  );
}
