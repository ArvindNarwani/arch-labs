"use client";

import { useId } from "react";
import { motion, useReducedMotion, type MotionProps } from "framer-motion";
import styles from "./ProcessNetwork.module.css";

type Item = { step: string; title: string };

type Props = {
  chapter?: number;
  active?: number;
  selected: number;
  onSelect: (index: number) => void;
  items: Item[];
};

type Point = [number, number];
type Edge = [number, number];

// One layout per process step. The story starts as a single straight line,
// opens into the network while the work is scoped and designed, runs on
// parallel tracks through the build, tightens for review, and lands back in a
// single line at launch.
const LAYOUTS: Point[][] = [
  [
    [85, 220],
    [265, 220],
    [445, 220],
    [625, 220],
    [790, 220],
  ],
  [
    [85, 220],
    [315, 95],
    [315, 345],
    [535, 220],
    [745, 220],
  ],
  [
    [85, 220],
    [300, 130],
    [300, 310],
    [520, 220],
    [735, 220],
  ],
  [
    [85, 220],
    [285, 165],
    [285, 275],
    [510, 220],
    [730, 220],
  ],
  [
    [85, 220],
    [265, 220],
    [445, 220],
    [625, 220],
    [790, 220],
  ],
];

const EDGES: Edge[] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [3, 4],
];

const ACCENT = "#c8f06a";
const ACCENT_SOFT = "#e6ffb0";
const INK = "#07080a";
const SURFACE = "#101216";
const EDGE = "#343a42";
const ICON = "#e9ece4";
const MUTED = "#8f959e";

// framer-motion's bundled types mark pathLength as a custom-value object; the
// runtime still accepts numbers (as documented), so keep the public API clean.
const drawFrom = { pathLength: 0 } as unknown as MotionProps["initial"];
const drawTo = { pathLength: 1 } as unknown as MotionProps["whileInView"];

export default function ProcessNetwork({
  chapter = 0,
  active = -1,
  selected,
  onSelect,
  items,
}: Props) {
  const reduced = useReducedMotion();
  const patternId = `pn-${useId().replace(/:/g, "")}`;
  const points = LAYOUTS[chapter] ?? LAYOUTS[0];
  const last = items.length - 1;

  return (
    <div className={styles.root}>
      <svg
        className={styles.svg}
        viewBox="0 0 880 440"
        role="img"
        aria-label="Arch Labs process network"
      >
        <defs>
          <pattern
            id={patternId}
            width="22"
            height="22"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.8" fill="#ffffff13" />
          </pattern>
        </defs>

        <rect width="880" height="440" fill={`url(#${patternId})`} />

        {EDGES.map(([a, b], i) => {
          const start = points[a];
          const end = points[b];
          const d = `M ${start[0]} ${start[1]} C ${(start[0] + end[0]) / 2} ${start[1]}, ${(start[0] + end[0]) / 2} ${end[1]}, ${end[0]} ${end[1]}`;

          return (
            <g key={`${a}-${b}-${i}`}>
              <motion.path
                initial={drawFrom}
                whileInView={drawTo}
                viewport={{ once: true }}
                animate={{ d }}
                transition={{ duration: reduced ? 0 : 1 }}
                fill="none"
                stroke={EDGE}
                strokeWidth="1"
              />
              <motion.path
                animate={{ d, opacity: active >= a ? 0.95 : 0.35 }}
                transition={{ duration: reduced ? 0 : 1 }}
                fill="none"
                stroke={ACCENT}
                strokeWidth="1.5"
                strokeDasharray="9 180"
                className={styles.flow}
                style={{ animationDelay: `${i * -0.6}s` }}
              />
            </g>
          );
        })}

        {points.map(([x, y], i) => {
          const isActive = active === i;
          const isSelected = selected === i;
          const label = items[i]?.title?.split(" ")[0]?.toUpperCase() ?? "";

          return (
            <g
              key={i}
              className={styles.nodeGroup}
              style={{ transform: `translate(${x}px, ${y}px)` }}
            >
              <circle
                className={styles.node}
                r={isSelected ? 33 : 27}
                fill={isActive ? ACCENT : SURFACE}
                stroke={isSelected || isActive ? ACCENT_SOFT : EDGE}
                strokeWidth="1"
              />
              {isActive && (
                <circle
                  r="35"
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
                strokeWidth="1.5"
              />
              <text
                y="52"
                textAnchor="middle"
                fill={isActive ? ACCENT_SOFT : MUTED}
                fontSize="9"
                letterSpacing="1.4"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {label}
              </text>
              <text
                y="-45"
                textAnchor="middle"
                fill={isActive ? ACCENT : MUTED}
                fillOpacity={isActive ? 0.9 : 0.6}
                fontSize="8"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {String(i + 1).padStart(2, "0")}
              </text>
            </g>
          );
        })}
      </svg>

      {points.map(([x, y], i) => (
        <button
          key={i}
          type="button"
          className={styles.target}
          aria-label={`Inspect ${items[i]?.title ?? `step ${i + 1}`}`}
          aria-pressed={selected === i}
          style={{ left: `${(x / 880) * 100}%`, top: `${(y / 440) * 100}%` }}
          onClick={() => onSelect(i)}
        />
      ))}
    </div>
  );
}
