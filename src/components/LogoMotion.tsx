"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./LogoMotion.module.css";

type Props = {
  className?: string;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

const WORD_ROWS = ["ARCH", "LABS"];

export default function LogoMotion({ className = "" }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [started, setStarted] = useState(false);
  const [runId, setRunId] = useState(0);

  // Start the sting the first time the visual scrolls into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Pointer-reactive particle field, scoped to the card.
  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let particles: Particle[] = [];

    const ink = () =>
      getComputedStyle(root).getPropertyValue("--lm-ink").trim() || "#0b0d10";

    const size = () => {
      const rect = root.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(70, (width * height) / 9000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const color = ink();
      ctx.fillStyle = color;
      ctx.strokeStyle = color;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 96) {
            ctx.globalAlpha = (1 - distance / 96) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 140) {
          ctx.globalAlpha = (1 - distance / 140) * 0.4;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      if (!reduce) frame = requestAnimationFrame(draw);
    };

    const onResize = () => {
      size();
      if (reduce) draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      if (reduce) return;

      const px = (pointer.x / rect.width - 0.5) * 2;
      const py = (pointer.y / rect.height - 0.5) * 2;
      root.style.setProperty("--lm-ry", `${px * 6}deg`);
      root.style.setProperty("--lm-rx", `${-py * 6}deg`);
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      root.style.setProperty("--lm-ry", "0deg");
      root.style.setProperty("--lm-rx", "0deg");
    };

    size();
    draw();
    window.addEventListener("resize", onResize);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const replay = () => setRunId((id) => id + 1);

  return (
    <div ref={rootRef} className={`${styles.root} ${className}`}>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

      <div
        key={runId}
        className={`${styles.stage} ${started ? styles.play : ""}`}
        aria-hidden="true"
      >
        <svg
          className={styles.logo}
          viewBox="190 110 660 620"
          role="presentation"
          focusable="false"
        >
          <circle
            className={styles.ring}
            cx="510"
            cy="418"
            r="226"
            fill="none"
            stroke="var(--lm-ink)"
            strokeWidth="72"
            pathLength={360}
            transform="rotate(12 510 418)"
          />
          <path
            className={styles.mark}
            fill="var(--lm-ink)"
            fillRule="evenodd"
            d="M488 272H548L640 500H585L570 455H462L445 500H387ZM517 318L553 412H480Z"
          />
          <g transform="translate(515 385) rotate(-34)">
            <ellipse
              className={styles.orbit}
              rx="365"
              ry="78"
              fill="none"
              stroke="var(--lm-bg)"
              strokeWidth="30"
              pathLength={100}
            />
            <ellipse
              className={styles.orbit}
              rx="365"
              ry="78"
              fill="none"
              stroke="var(--lm-ink)"
              strokeWidth="9"
              pathLength={100}
            />
            <circle className={`${styles.t} ${styles.t3}`} r="5" fill="var(--lm-ink)" fillOpacity="0.2" />
            <circle className={`${styles.t} ${styles.t2}`} r="7.5" fill="var(--lm-ink)" fillOpacity="0.4" />
            <circle className={`${styles.t} ${styles.t1}`} r="10" fill="var(--lm-ink)" fillOpacity="0.65" />
            <circle className={styles.dot} r="13" fill="var(--lm-ink)" />
          </g>
        </svg>

        <div className={styles.word}>
          {WORD_ROWS.map((row) => (
            <div key={row} className={styles.row}>
              {row.split("").map((letter, index) => (
                <span
                  key={`${row}-${letter}-${index}`}
                  style={
                    {
                      "--i": (row === "ARCH" ? index : index + 4),
                    } as CSSProperties
                  }
                >
                  {letter}
                </span>
              ))}
            </div>
          ))}
          <div className={styles.tag} style={{ "--i": 10 } as CSSProperties}>
            Connect · Create · Conquer
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={replay}
        className={styles.replay}
        aria-label="Replay logo animation"
      >
        Replay
      </button>
    </div>
  );
}
