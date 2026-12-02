"use client";

import { useEffect, useRef, useState } from "react";

const STAR_GLYPHS = ["✦", "✧", "⋆", "˚", "✮"];

function seededRandom(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export default function StarfieldBackground({
  targetRef,
  minGapPx = 110,
  fullViewport = false,
}) {
  const selfRef = useRef(null);
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const measureEl = targetRef?.current ?? selfRef.current?.parentElement;
    if (!measureEl && !fullViewport) return;

    const generateSpacedStars = () => {
      const width = Math.max(
        fullViewport ? window.innerWidth : measureEl.clientWidth,
        window.innerWidth || 0,
        320
      );

      const height = Math.max(
        fullViewport ? window.innerHeight : measureEl.scrollHeight,
        measureEl?.getBoundingClientRect().height ?? 0,
        window.innerHeight || 0,
        600
      );

      const placed = [];
      const maxAttempts = 2500;
      const padding = 28;
      let starId = 0;

      for (let attempt = 0; attempt < maxAttempts; attempt++) {
        const r1 = seededRandom(attempt * 5 + 1);
        const r2 = seededRandom(attempt * 5 + 2);
        const r3 = seededRandom(attempt * 5 + 3);
        const r4 = seededRandom(attempt * 5 + 4);
        const r5 = seededRandom(attempt * 5 + 5);

        const xPx =
          padding + r2 * Math.max(width - padding * 2, 40);
        const yPx =
          padding + r3 * Math.max(height - padding * 2, 40);

        const tooClose = placed.some((existing) => {
          const dx = existing.xPx - xPx;
          const dy = existing.yPx - yPx;
          return Math.hypot(dx, dy) < minGapPx;
        });

        if (tooClose) continue;

        placed.push({
          id: starId++,
          glyph: STAR_GLYPHS[Math.floor(r1 * STAR_GLYPHS.length)],
          xPx: Math.round(xPx),
          yPx: Math.round(yPx),
          sizeRem: Number((0.75 + r4 * 0.85).toFixed(2)),
          opacity: Number((0.16 + r5 * 0.34).toFixed(2)),
          rotateDeg: Math.round((r2 - 0.5) * 36),
        });
      }

      setStars(placed);
    };

    generateSpacedStars();

    const observer = new ResizeObserver(() => {
      generateSpacedStars();
    });

    if (measureEl) observer.observe(measureEl);
    window.addEventListener("resize", generateSpacedStars);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", generateSpacedStars);
    };
  }, [targetRef, minGapPx, fullViewport]);

  return (
    <div
      ref={selfRef}
      aria-hidden="true"
      className={`pointer-events-none select-none z-0 overflow-hidden ${
        fullViewport
          ? "fixed inset-0 h-screen w-screen"
          : "absolute inset-0 min-h-full w-full"
      }`}
    >
      {stars.map((star) => (
        <span
          key={star.id}
          style={{
            left: `${star.xPx}px`,
            top: `${star.yPx}px`,
            fontSize: `${star.sizeRem}rem`,
            opacity: star.opacity,
            transform: `translate(-50%, -50%) rotate(${star.rotateDeg}deg)`,
          }}
          className="absolute leading-none text-base-content"
        >
          {star.glyph}
        </span>
      ))}
    </div>
  );
}
