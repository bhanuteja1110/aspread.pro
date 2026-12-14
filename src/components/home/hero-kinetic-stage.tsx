"use client";

import React, { useEffect, useRef } from "react";
import { usePerformanceTier } from "@/components/motion/performance-provider";

/**
 * Lightweight adaptive 2D depth canvas for Act I (Hero).
 * - Desktop fine-pointer: subtle 60fps perspective pulse paused automatically when offscreen.
 * - Mobile / touch / reduced-motion: zero rAF loop; renders a single crisp static frame.
 */
export function HeroKineticStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { allowRichMotion } = usePerformanceTier();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let inView = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      // Cap DPR at 1.5 so high-DPI screens never burn fill-rate on ambient lines
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      const t = timeMs * 0.00045;
      const horizonY = height * 0.62;
      const vanishX = width * 0.5 + Math.sin(t * 0.9) * (allowRichMotion ? 18 : 0);

      // Subtle architectural perspective rays
      ctx.lineWidth = 1;
      const rayCount = allowRichMotion ? 11 : 7;
      for (let i = 0; i < rayCount; i++) {
        const ratio = i / (rayCount - 1) - 0.5;
        const bottomX = width * 0.5 + ratio * width * 1.45;
        const alpha = 0.055 * (1 - Math.abs(ratio) * 1.15);
        if (alpha <= 0) continue;

        ctx.strokeStyle = `rgba(139, 155, 203, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY * 0.42);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      // Depth-pulsing horizontal architectural scanlines
      const ringCount = allowRichMotion ? 6 : 4;
      for (let j = 0; j < ringCount; j++) {
        const phase = allowRichMotion ? (j / ringCount + (t % 1)) % 1 : j / ringCount;
        const eased = phase * phase;
        const y = horizonY * 0.42 + eased * (height - horizonY * 0.42);
        const alpha = Math.sin(phase * Math.PI) * 0.07;
        if (alpha <= 0.004) continue;

        ctx.strokeStyle = `rgba(82, 104, 184, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    resize();
    drawFrame(0);

    if (!allowRichMotion) {
      window.addEventListener("resize", resize, { passive: true });
      return () => window.removeEventListener("resize", resize);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const tick = (now: number) => {
      if (inView) {
        drawFrame(now);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [allowRichMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
