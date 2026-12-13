"use client";

import { useEffect, useRef, useState } from "react";
import ProcessNetwork from "@/components/ProcessNetwork";
import { process as processSteps } from "@/lib/data";
import styles from "./Process.module.css";

const CHAPTERS = [
  {
    title: ["Discover.", "Outcome first."],
    body: "Before anything gets built, we agree on what success looks like — and what we're deliberately leaving out.",
  },
  {
    title: ["Design & plan.", "Clarity before code."],
    body: "Architecture and experience are decided together, so the plan is buildable before a line of code is written.",
  },
  {
    title: ["Build & execute.", "Progress you can see."],
    body: "Short cycles, visible progress, and engineering you won't have to untangle later.",
  },
  {
    title: ["Review & QA.", "Tested at every layer."],
    body: "We test the edges — speed, security, accessibility, and the details that decide whether it feels finished.",
  },
  {
    title: ["Launch & support.", "Built to keep growing."],
    body: "A calm launch, a clean handover, and support that keeps the product moving after day one.",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  // Map scroll progress through the tall section onto the five story chapters.
  useEffect(() => {
    let frame = 0;
    // Small dead zone at each chapter boundary so trackpad jitter can't make
    // the story flicker between two steps while the page settles.
    const HYSTERESIS = 0.03;

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight);
      const raw = (-rect.top / span) * CHAPTERS.length;
      const next = Math.min(
        CHAPTERS.length - 1,
        Math.max(0, Math.floor(raw)),
      );

      setChapter((current) => {
        if (next === current + 1 && raw < next + HYSTERESIS) return current;
        if (next === current - 1 && raw > current - HYSTERESIS) return current;
        return next;
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Each chapter follows its own step; inspecting a node holds until the story
  // moves on, then the detail returns to the current step.
  useEffect(() => {
    setPicked(null);
  }, [chapter]);

  const current = CHAPTERS[chapter] ?? CHAPTERS[0];
  const selected = picked ?? chapter;
  const detail = processSteps[selected] ?? processSteps[0];

  return (
    <section
      ref={sectionRef}
      id="process"
      className={styles.story}
      aria-label="How we work"
    >
      <div className={styles.sticky}>
        <div className={styles.sectionTop}>
          <span className={styles.eyebrow}>03 / How we work</span>
          <span className={styles.eyebrow}>
            Step {String(chapter + 1).padStart(2, "0")} /{" "}
            {String(CHAPTERS.length).padStart(2, "0")}
          </span>
        </div>

        <div className={styles.heading}>
          <h2 key={`title-${chapter}`}>
            {current.title[0]}
            <br />
            <span>{current.title[1]}</span>
          </h2>
          <p key={`body-${chapter}`}>{current.body}</p>
        </div>

        <div className={styles.network}>
          <ProcessNetwork
            chapter={chapter}
            active={chapter}
            selected={selected}
            onSelect={setPicked}
            items={processSteps}
          />
        </div>

        <div className={styles.bottom}>
          <div className={styles.marks} aria-hidden="true">
            {CHAPTERS.map((_, index) => (
              <span
                key={index}
                className={styles.mark}
                data-active={index === chapter}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            ))}
          </div>

          <div className={styles.detail} aria-live="polite">
            <div key={`${detail.step}-${selected}`} className={styles.detailIn}>
              <strong>
                {detail.step} / {detail.title}
              </strong>
              <p>{detail.text}</p>
            </div>
            <a href="/process" className={styles.fullProcess}>
              Full process ↗
            </a>
          </div>

          <div className={styles.hint}>Select a node to explore ↗</div>
        </div>

        <ol className="sr-only">
          {processSteps.map((step) => (
            <li key={step.step}>
              {step.step} {step.title}: {step.text}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
