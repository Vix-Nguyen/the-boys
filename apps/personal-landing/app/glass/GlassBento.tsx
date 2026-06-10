"use client";

import { useEffect, useRef, useState } from "react";
import type { Metric } from "../data";

// Parses "97%" -> { target: 97, suffix: "%" }, "400" -> { target: 400, suffix: "" }
function parse(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { target: 0, suffix: value };
  return { target: Number(match[1]), suffix: match[2] };
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function CountTile({ metric, reduced }: { metric: Metric; reduced: boolean }) {
  const { target, suffix } = parse(metric.value);
  const [display, setDisplay] = useState(reduced ? target : 0);
  const ref = useRef<HTMLDivElement>(null);
  const ran = useRef(false);

  // Count-up when the tile scrolls into view.
  useEffect(() => {
    if (reduced) {
      setDisplay(target);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || ran.current) return;
        ran.current = true;
        const duration = 1100;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
          setDisplay(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, reduced]);

  // Pointer tilt / parallax.
  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${px * 10}deg`);
    el.style.setProperty("--rx", `${-py * 10}deg`);
  }

  function reset() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <div
      ref={ref}
      className="tile panel"
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <div className="num">
        {display}
        {suffix}
      </div>
      <div className="cap">{metric.label}</div>
    </div>
  );
}

export default function GlassBento({ metrics }: { metrics: Metric[] }) {
  const reduced = useReducedMotion();
  return (
    <section className="bento" aria-label="Career metrics">
      {metrics.map((m) => (
        <CountTile metric={m} reduced={reduced} key={m.label} />
      ))}
    </section>
  );
}
