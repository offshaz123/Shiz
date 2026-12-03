"use client";

import { useEffect, useRef } from "react";

/**
 * The moving background behind the hero.
 *
 * A grid that drifts, with a handful of points of light travelling
 * along it and a soft glow that moves underneath. Drawn on a canvas
 * because the alternative — a hundred absolutely-positioned divs each
 * with its own CSS animation — is a hundred composited layers, and on
 * a mid-range phone that is where the frame budget goes.
 *
 * The brief asked for something that looks impressive in the first
 * three seconds and still scores well on a phone. Those pull against
 * each other, so the rules here are deliberate:
 *
 *  - Nothing is drawn until the element is actually on screen. A
 *    background animating behind content the visitor has scrolled past
 *    is pure heat.
 *  - It stops when the tab is hidden.
 *  - It runs at roughly 30 frames a second, not 60. For a slow drift
 *    nobody can tell, and it halves the work.
 *  - prefers-reduced-motion draws one static frame and stops. Not a
 *    blank box — the look survives, the movement does not.
 *  - The canvas is sized to the element rather than the window, and
 *    capped at 1.5x device pixels, so a phone with a 3x screen is not
 *    asked to fill nine times the pixels for a background blur.
 *
 * Colours come from the page's own CSS custom properties, so this
 * follows the brand and the light/dark switch without knowing anything
 * about either.
 */

type Spark = { x: number; y: number; speed: number; size: number; life: number };

export function HeroField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let scale = 1;
    let sparks: Spark[] = [];
    let frame = 0;
    let running = false;
    let last = 0;

    /** The accent colour, read off the page so the brand owns it. */
    function accent(alpha: number): string {
      const root = getComputedStyle(document.documentElement);
      const raw = root.getPropertyValue("--brand-pink").trim() || "#ec4899";
      // Works for #rgb and #rrggbb; anything else falls back.
      const hex = raw.replace("#", "");
      if (hex.length !== 3 && hex.length !== 6) return `rgba(236, 72, 153, ${alpha})`;
      const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
      const n = parseInt(full, 16);
      return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
    }

    function size() {
      const box = canvas!.getBoundingClientRect();
      // 1.5 rather than the full device ratio: this is a soft grid and
      // a glow, and nobody has ever noticed one at three times the
      // pixels. A phone would.
      scale = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(box.width));
      height = Math.max(1, Math.round(box.height));
      canvas!.width = Math.round(width * scale);
      canvas!.height = Math.round(height * scale);
      ctx!.setTransform(scale, 0, 0, scale, 0, 0);

      const wanted = Math.min(26, Math.round((width * height) / 42000));
      sparks = Array.from({ length: wanted }, () => newSpark(true));
    }

    function newSpark(anywhere = false): Spark {
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : height + 20,
        speed: 0.18 + Math.random() * 0.5,
        size: 1 + Math.random() * 1.6,
        life: Math.random(),
      };
    }

    const GRID = 56;

    function draw(drift: number) {
      ctx!.clearRect(0, 0, width, height);

      // The grid. Drawn as two sets of lines rather than a repeating
      // image so it can slide by a fraction of a pixel smoothly.
      ctx!.lineWidth = 1;
      ctx!.strokeStyle = accent(0.06);
      ctx!.beginPath();
      const shift = drift % GRID;
      for (let x = -GRID + shift; x < width + GRID; x += GRID) {
        ctx!.moveTo(x, 0);
        ctx!.lineTo(x, height);
      }
      for (let y = -GRID + shift; y < height + GRID; y += GRID) {
        ctx!.moveTo(0, y);
        ctx!.lineTo(width, y);
      }
      ctx!.stroke();

      // A wide, soft glow low on the left, drifting. One radial
      // gradient is cheaper than any number of blurred divs.
      const gx = width * (0.28 + Math.sin(drift / 900) * 0.07);
      const gy = height * (0.72 + Math.cos(drift / 1100) * 0.05);
      const glow = ctx!.createRadialGradient(gx, gy, 0, gx, gy, Math.max(width, height) * 0.55);
      glow.addColorStop(0, accent(0.16));
      glow.addColorStop(0.55, accent(0.05));
      glow.addColorStop(1, accent(0));
      ctx!.fillStyle = glow;
      ctx!.fillRect(0, 0, width, height);

      // Points of light rising. Few, slow, and soft — a background
      // that competes with the headline is a background that failed.
      for (const spark of sparks) {
        const fade = 0.25 + Math.sin(spark.life * Math.PI) * 0.45;
        ctx!.fillStyle = accent(fade);
        ctx!.beginPath();
        ctx!.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function step(now: number) {
      if (!running) return;
      // About 30 frames a second. For a drift this slow the difference
      // is invisible and the saving is half the work.
      if (now - last < 33) {
        frame = requestAnimationFrame(step);
        return;
      }
      last = now;

      for (const spark of sparks) {
        spark.y -= spark.speed;
        spark.life += 0.004;
        if (spark.y < -20 || spark.life > 1) Object.assign(spark, newSpark());
      }
      draw(now / 60);
      frame = requestAnimationFrame(step);
    }

    function start() {
      if (running || still) return;
      running = true;
      last = 0;
      frame = requestAnimationFrame(step);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(frame);
    }

    size();
    draw(0);

    // Only while it is on screen. Scrolled past is not worth a frame.
    const watcher = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 },
    );
    watcher.observe(canvas);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    const resizer = new ResizeObserver(() => {
      size();
      draw(0);
    });
    resizer.observe(canvas);

    return () => {
      stop();
      watcher.disconnect();
      resizer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
