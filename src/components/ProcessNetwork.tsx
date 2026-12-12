"use client";

import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion, type MotionProps } from "framer-motion";
import styles from "./ProcessNetwork.module.css";

type Item = { step: string; title: string };

type Props = {
  items: Item[];
  active: number;
  onSelect: (index: number) => void;
};

type Point = [number, number];
type Edge = [number, number];

// Desktop: a diamond relay — Discover splits into Design/Build, then Review, then Launch.
const DESKTOP_POINTS: Point[] = [
  [90, 220],
  [290, 110],
  [290, 330],
  [510, 220],
  [720, 220],
];

// Mobile: a readable vertical chain.
const MOBILE_POINTS: Point[] = [
  [180, 70],
  [145, 200],
  [215, 330],
  [150, 460],
  [180, 590],
];

const DESKTOP_EDGES: Edge[] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [3, 4],
];

const MOBILE_EDGES: Edge[] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
];

const ACCENT = "#c8f06a";
const ACCENT_SOFT = "#e6ffb0";
const INK = "#0a0a0a";
const SURFACE = "#101216";
const STROKE = "#39404a";
const ICON = "#e6e9e0";
const MUTED = "#8b929c";

// framer-motion's bundled types mark pathLength as a custom-value object; the
// runtime still accepts numbers (as documented), so keep the public API clean.
const drawFrom = { pathLength: 0 } as unknown as MotionProps["initial"];
const drawTo = { pathLength: 1 } as unknown as MotionProps["whileInView"];

export default function ProcessNetwork({ items, active, onSelect }: Props) {
  const reduced = useReducedMotion();
  const patternId = useId().replace(/:/g, "");
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const points = narrow ? MOBILE_POINTS : DESKTOP_POINTS;
  const edges = narrow ? MOBILE_EDGES : DESKTOP_EDGES;
  const viewW = narrow ? 360 : 880;
  const viewH = narrow ? 660 : 440;
  const baseR = narrow ? 24 : 27;
  const selectedR = narrow ? 30 : 33;
  const labelSize = narrow ? 11 : 10;
  const numberSize = narrow ? 10 : 9;
  const labelOffset = narrow ? 42 : 52;
  const numberOffset = narrow ? -40 : -45;
  const last = items.length - 1;

  return (
    <div className={styles.wrap}>
      <svg
        className={styles.svg}
        viewBox={`0 0 ${viewW} ${viewH}`}
        role="img"
        aria-label="Arch Labs process network"
      >
        <defs>
          <pattern id={patternId} width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="#ffffff13" />
          </pattern>
        </defs>

        <rect width={viewW} height={viewH} fill={`url(#${patternId})`} />

        {edges.map(([a, b], i) => {
          const start = points[a];
          const end = points[b];
          const d = `M ${start[0]} ${start[1]} C ${(start[0] + end[0]) / 2} ${start[1]}, ${(start[0] + end[0]) / 2} ${end[1]}, ${end[0]} ${end[1]}`;

          return (
            <g key={`${a}-${b}-${i}`}>
              <motion.path
                initial={drawFrom}
                whileInView={drawTo}
                viewport={{ once: true, margin: "-60px" }}
                animate={{ d }}
                transition={{ duration: reduced ? 0 : 1.2, delay: reduced ? 0 : i * 0.15 }}
                fill="none"
                stroke={STROKE}
                strokeWidth="1"
              />
              <motion.path
                animate={{ d, opacity: active >= a ? 0.95 : 0.35 }}
                transition={{ duration: reduced ? 0 : 0.8 }}
                fill="none"
                stroke={ACCENT}
                strokeWidth="1.5"
                strokeDasharray="9 180"
                className={reduced ? undefined : styles.flow}
                style={{ animationDelay: `${i * -0.6}s` }}
              />
            </g>
          );
        })}

        {points.map(([x, y], i) => {
          const isActive = active === i;
          return (
            <motion.g
              key={i}
              animate={{ x, y }}
              transition={{ duration: reduced ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <circle
                r={isActive ? selectedR : baseR}
                fill={isActive ? ACCENT : SURFACE}
                stroke={isActive ? ACCENT_SOFT : STROKE}
                strokeWidth="1"
                style={{ transition: "r 0.25s ease, fill 0.25s ease, stroke 0.25s ease" }}
              />
              {isActive && !reduced && (
                <circle
                  r={selectedR + 2}
                  fill="none"
                  stroke={ACCENT}
                  opacity="0.5"
                  className={styles.pulse}
                />
              )}
              <path
                d={
                  i === 0
                    ? "M -8 0 H 8 M 0 -8 V 8"
                    : i === last
                      ? "M -8 0 L -2 6 L 9 -7"
                      : "M -8 -5 L 0 -10 L 8 -5 V 5 L 0 10 L -8 5 Z"
                }
                fill="none"
                stroke={isActive ? INK : ICON}
                strokeWidth={narrow ? 1.7 : 1.5}
              />
              <text
                y={labelOffset}
                textAnchor="middle"
                fill={isActive ? ACCENT_SOFT : MUTED}
                fontSize={labelSize}
                letterSpacing="1.4"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {items[i]?.title.split(" ")[0].toUpperCase()}
              </text>
              <text
                y={numberOffset}
                textAnchor="middle"
                fill={ACCENT}
                fillOpacity={isActive ? 0.9 : 0.45}
                fontSize={numberSize}
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {items[i]?.step}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {points.map(([x, y], i) => {
        const label = items[i]?.title ?? `Step ${i + 1}`;
        return (
          <button
            key={i}
            type="button"
            className={styles.target}
            aria-label={`Select ${label} step`}
            aria-pressed={active === i}
            style={{ left: `${(x / viewW) * 100}%`, top: `${(y / viewH) * 100}%` }}
            onClick={() => onSelect(i)}
            onPointerEnter={() => onSelect(i)}
          />
        );
      })}
    </div>
  );
}
