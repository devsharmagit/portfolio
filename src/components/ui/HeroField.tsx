"use client";

import { useEffect, useRef } from "react";

const GAP = 24;
const RADIUS = 190;
const PUSH = 12;
const IDLE_MS = 2400;

/**
 * Dot grid that swells and parts around the cursor. When the pointer is idle
 * (or on touch devices) a slow "autopilot" drifts across the field instead.
 * Static under reduced motion; paused when off-screen or the tab is hidden.
 */
export default function HeroField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let points = new Float32Array(0);
    let dot = "0 0% 100%";
    let signal = "16 100% 58%";
    let frame = 0;
    let onScreen = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, lastMove: -Infinity };

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      dot = styles.getPropertyValue("--dot").trim() || dot;
      signal = styles.getPropertyValue("--signal").trim() || signal;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const { x: px, y: py } = pointer;
      const near: number[] = [];

      ctx.fillStyle = `hsl(${dot} / 0.2)`;
      ctx.beginPath();
      for (let i = 0; i < points.length; i += 2) {
        const dx = points[i] - px;
        const dy = points[i + 1] - py;
        const d2 = dx * dx + dy * dy;
        if (d2 < RADIUS * RADIUS && !reduceMotion) {
          near.push(i, Math.sqrt(d2));
        } else {
          ctx.rect(points[i] - 0.6, points[i + 1] - 0.6, 1.2, 1.2);
        }
      }
      ctx.fill();

      for (let j = 0; j < near.length; j += 2) {
        const i = near[j];
        const d = Math.max(near[j + 1], 1);
        const t = 1 - d / RADIUS;
        const e = t * t * (3 - 2 * t);
        const x = points[i] + ((points[i] - px) / d) * e * PUSH;
        const y = points[i + 1] + ((points[i + 1] - py) / d) * e * PUSH;
        const r = 0.7 + e * 1.5;

        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${dot} / ${0.2 + e * 0.4})`;
        ctx.fill();
        if (e > 0.2) {
          ctx.fillStyle = `hsl(${signal} / ${(e - 0.2) * 1.1})`;
          ctx.fill();
        }
      }
    };

    const autopilot = (now: number) => {
      const t = now / 1000;
      pointer.tx = width * (0.62 + 0.26 * Math.sin(t * 0.31));
      pointer.ty = height * (0.42 + 0.24 * Math.sin(t * 0.47 + 1.3));
    };

    const tick = (now: number) => {
      if (now - pointer.lastMove > IDLE_MS) autopilot(now);
      pointer.x += (pointer.tx - pointer.x) * 0.09;
      pointer.y += (pointer.ty - pointer.y) * 0.09;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduceMotion || frame || !onScreen || document.hidden) return;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.floor(width / GAP) + 1;
      const rows = Math.floor(height / GAP) + 1;
      const ox = (width - (cols - 1) * GAP) / 2;
      const oy = (height - (rows - 1) * GAP) / 2;
      points = new Float32Array(cols * rows * 2);
      let k = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          points[k++] = ox + c * GAP;
          points[k++] = oy + r * GAP;
        }
      }
      draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      pointer.lastMove = performance.now();
    };

    const onVisibility = () => (document.hidden ? stop() : start());

    readColors();
    resize();
    autopilot(performance.now());
    pointer.x = pointer.tx;
    pointer.y = pointer.ty;
    if (reduceMotion) {
      pointer.x = pointer.y = -1e4;
      draw();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    intersection.observe(canvas);
    const themeObserver = new MutationObserver(() => {
      readColors();
      draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={`field-mask pointer-events-none ${className}`} />;
}
