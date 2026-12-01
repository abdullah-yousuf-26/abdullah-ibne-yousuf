"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import { about } from "@/lib/data";

// Each word brightens as you scroll past it.
function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {w}
    </motion.span>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = about.statement.split(" ");

  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-32">
      <h2 className="sr-only">About me</h2>
      <div ref={ref}>
        <p className="font-display text-3xl font-light leading-[1.25] tracking-tight sm:text-5xl">
          {words.map((w, i) => (
            <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>
      </div>

      <Reveal className="mt-16">
        <GlassCard className="grid divide-y divide-fg/10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {about.facts.map((f) => (
            <dl key={f.k} className="p-6">
              <dt className="text-sm text-muted">{f.k}</dt>
              <dd className="mt-1 font-display text-lg">{f.v}</dd>
            </dl>
          ))}
        </GlassCard>
      </Reveal>

      <div className="mt-20 grid gap-12 md:grid-cols-2">
        <Reveal>
          <h3 className="font-display text-2xl font-light">What I’m doing now</h3>
          <ul className="mt-5 space-y-3 text-muted">
            {about.now.map((n) => (
              <li key={n} className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-a1" />
                {n}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="font-display text-2xl font-light">My journey</h3>
          <ol className="mt-5 space-y-6 border-l border-fg/10 pl-6">
            {about.timeline.map((t) => (
              <li key={t.title} className="relative">
                <span className="absolute -left-[1.9rem] top-1.5 h-2.5 w-2.5 rounded-full bg-a1" />
                <p className="text-sm text-muted">{t.year}</p>
                <p className="font-display text-lg">{t.title}</p>
                <p className="mt-1 text-sm text-muted">{t.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
