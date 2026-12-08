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
  onlyMargins = true,
  centerColumnWidth = 700,
  marginBufferPx = 12,
  parallaxSpeed = 0.15,
}) {
  const selfRef = useRef(null);
  const [stars, setStars] = useState([]);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const measureEl = targetRef?.current ?? selfRef.current?.parentElement;
    if (!measureEl && !fullViewport) return;

    const generateSpacedStars = () => {
      const width = fullViewport
        ? window.innerWidth || 320
        : Math.max(measureEl?.clientWidth ?? 0, window.innerWidth || 0, 320);

      const height = Math.max(
        fullViewport ? window.innerHeight : measureEl?.scrollHeight ?? 0,
        measureEl?.getBoundingClientRect().height ?? 0,
        window.innerHeight || 0,
        600
      );

      const hasSideMargins =
        onlyMargins && width > centerColumnWidth + marginBufferPx * 2;
      const centerLeft = (width - centerColumnWidth) / 2 - marginBufferPx;
      const centerRight = (width + centerColumnWidth) / 2 + marginBufferPx;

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

        const xPx = padding + r2 * Math.max(width - padding * 2, 40);
        const yPx = padding + r3 * Math.max(height - padding * 2, 40);

        if (hasSideMargins && xPx > centerLeft && xPx < centerRight) {
          continue;
        }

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
          depthFactor: Number((0.7 + r5 * 0.6).toFixed(2)),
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
  }, [
    targetRef,
    minGapPx,
    fullViewport,
    onlyMargins,
    centerColumnWidth,
    marginBufferPx,
  ]);

  useEffect(() => {
    let frameId = null;

    const handleScroll = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY || window.pageYOffset || 0);
        frameId = null;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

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
      {stars.map((star) => {
        const yOffsetPx = -(scrollY * parallaxSpeed * star.depthFactor);

        return (
          <span
            key={star.id}
            style={{
              left: `${star.xPx}px`,
              top: `${star.yPx}px`,
              fontSize: `${star.sizeRem}rem`,
              opacity: star.opacity,
              transform: `translate3d(-50%, calc(-50% + ${yOffsetPx.toFixed(1)}px), 0) rotate(${star.rotateDeg}deg)`,
              willChange: "transform",
            }}
            className="absolute leading-none text-neutral-300"
          >
            {star.glyph}
          </span>
        );
      })}
    </div>
  );
}
