"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { about } from "@/lib/data";

type Item = (typeof about.timeline)[number];

function Step({ t, last }: { t: Item; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  // 0 when this step's top reaches 65% down the screen, 1 when its bottom does
  const { scrollYProgress: prog } = useScroll({ target: ref, offset: ["start 0.65", "end 0.65"] });

  const lit = useTransform(prog, [0, 0.08], [0, 1]);          // dot glow
  const dotScale = useTransform(prog, [0, 0.08], [0.6, 1]);
  const text = useTransform(prog, [0, 0.12], [0.35, 1]);       // text brightens
  const headTop = useTransform(prog, (v) => `${v * 100}%`);    // glowing tip position
  const headOpacity = useTransform(prog, [0, 0.04, 0.96, 1], [0, 1, 1, 0]);

  return (
    <li ref={ref} className="relative pb-10 pl-8 last:pb-0">
      {/* Line from this dot down to the next one */}
      {!last && (
        <div aria-hidden className="absolute -bottom-3 left-0 top-3 w-px bg-fg/10">
          <motion.div
            style={{ scaleY: prog, boxShadow: "0 0 10px rgb(var(--a1) / 0.8)" }}
            className="absolute inset-y-0 -left-px w-[3px] origin-top bg-gradient-to-b from-a1 to-a2"
          />
          <motion.span
            style={{ top: headTop, opacity: headOpacity, boxShadow: "0 0 12px 3px rgb(var(--a1))" }}
            className="absolute -left-[2px] h-[5px] w-[5px] -translate-y-1/2 rounded-full bg-white"
          />
        </div>
      )}

      {/* Dot: dim until reached, then glows */}
      <span className="absolute left-0 top-1.5 h-3 w-3 -translate-x-1/2">
        <span className="absolute inset-0 rounded-full bg-fg/25" />
        <motion.span
          style={{ opacity: lit, scale: dotScale, boxShadow: "0 0 0 4px rgb(var(--a1) / 0.18), 0 0 20px 4px rgb(var(--a1) / 0.8)" }}
          className="absolute inset-0 rounded-full bg-a1"
        />
      </span>

      <motion.div style={{ opacity: text }}>
        <p className="text-sm text-a1">{t.year}</p>
        <p className="font-display text-lg">{t.title}</p>
        <p className="mt-1 text-sm text-muted">{t.text}</p>
      </motion.div>
    </li>
  );
}

export default function JourneyTimeline() {
  const n = about.timeline.length;
  return (
    <ol className="mt-6">
      {about.timeline.map((t, i) => (
        <Step key={t.title} t={t} last={i === n - 1} />
      ))}
    </ol>
  );
}
