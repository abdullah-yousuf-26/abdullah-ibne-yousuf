"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { projects } from "@/lib/data";
import Image from "next/image";

type Project = (typeof projects)[number];

// Cards stack on top of each other while scrolling; earlier ones recede slightly.
function Card({ p, i, n, progress }: { p: Project; i: number; n: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.04]);
  return (
    <div className="sticky mb-10" style={{ top: 112 + i * 20 }}>
      <motion.article style={{ scale }} className="origin-top overflow-hidden rounded-3xl border border-fg/10 bg-bg">
        <div className="grid md:grid-cols-5" style={{ background: "linear-gradient(135deg, rgb(var(--a1) / 0.08), rgb(var(--a2) / 0.08))" }}>
        <div
          className="relative min-h-56 md:col-span-2"
          style={{ background: `linear-gradient(${140 + i * 50}deg, rgb(var(--a1) / 0.55), rgb(var(--a2) / 0.55))` }}
        >
          <Image
            src={p.image}
            alt={`${p.title} screenshot`}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover object-top"
          />
        </div>
          <div className="flex flex-col p-7 md:col-span-3 md:p-9">
            <h3 className="font-display text-3xl font-light tracking-tight">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{p.blurb}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full border border-fg/10 px-3 py-1 text-xs text-muted">{t}</li>
              ))}
            </ul>
            <div className="mt-auto flex gap-6 pt-7 text-sm">
              <a href={p.live} className="inline-flex items-center gap-1.5 transition hover:text-a1">
                Live demo <ArrowUpRight size={15} />
              </a>
              <a href={p.repo} className="inline-flex items-center gap-1.5 text-muted transition hover:text-a1">
                <Github size={15} /> Source code
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end end"] });
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-28">
      <SectionTitle>Selected work</SectionTitle>
      <div ref={ref}>
        {projects.map((p, i) => (
          <Card key={p.title} p={p} i={i} n={projects.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
