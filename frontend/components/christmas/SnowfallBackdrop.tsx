"use client";

import React, { useEffect, useRef } from "react";
import { useChristmas } from "./ChristmasProvider";

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftPhase: number;
  driftSpeed: number;
  driftAmp: number;
  opacity: number;
  color: string;
  isGold: boolean;
}

const FROST_RGB = "232, 232, 232";
const GOLD_RGB = "184, 134, 11";
const CHAMPAGNE_RGB = "245, 208, 97";

function createFlake(width: number, height: number, randomY: boolean): Flake {
  const roll = Math.random();
  const isGold = roll > 0.78;
  const color =
    roll > 0.9 ? CHAMPAGNE_RGB : isGold ? GOLD_RGB : FROST_RGB;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -10 - Math.random() * 20,
    radius: 0.9 + Math.random() * 1.9,
    speedY: 14 + Math.random() * 26,
    driftPhase: Math.random() * Math.PI * 2,
    driftSpeed: 0.4 + Math.random() * 0.7,
    driftAmp: 10 + Math.random() * 18,
    opacity: isGold
      ? 0.25 + Math.random() * 0.35
      : 0.18 + Math.random() * 0.36,
    color,
    isGold,
  };
}

export function SnowfallBackdrop() {
  const { isActive } = useChristmas();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Flake[] = [];

    const setup = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(58, Math.max(22, Math.floor(width / 26)));
      flakes = Array.from({ length: targetCount }, () =>
        createFlake(width, height, true)
      );
    };

    const drawFrame = (dt: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (dt > 0) {
          f.driftPhase += f.driftSpeed * dt;
          f.y += f.speedY * dt;
          f.x += Math.sin(f.driftPhase) * f.driftAmp * dt;

          if (f.y > height + 10) {
            flakes[i] = createFlake(width, height, false);
            continue;
          }
          if (f.x < -15) f.x = width + 15;
          if (f.x > width + 15) f.x = -15;
        }

        if (f.isGold || f.radius > 2.1) {
          const glow = ctx.createRadialGradient(
            f.x,
            f.y,
            0,
            f.x,
            f.y,
            f.radius * 3.2
          );
          glow.addColorStop(0, `rgba(${f.color}, ${f.opacity})`);
          glow.addColorStop(1, `rgba(${f.color}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${f.color}, ${f.opacity})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    setup();

    if (reducedMotion) {
      drawFrame(0);
      window.addEventListener("resize", setup);
      return () => {
        window.removeEventListener("resize", setup);
      };
    }

    let animationId = 0;
    let lastTime = performance.now();
    let paused = document.hidden;

    const tick = (now: number) => {
      if (paused) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      drawFrame(dt);
      animationId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        lastTime = performance.now();
        animationId = window.requestAnimationFrame(tick);
      } else {
        window.cancelAnimationFrame(animationId);
      }
    };

    animationId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", setup);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", setup);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isActive]);

  if (!isActive) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none print:hidden"
    />
  );
}
