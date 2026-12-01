"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Layout, Server, Wrench } from "lucide-react";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { marquee, skillGroups } from "@/lib/data";

const icons = [Layout, Server, Wrench];

export default function Skills() {
  const band = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: band, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <section id="skills" className="py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionTitle>Tools I build with</SectionTitle>
        <Reveal>
          <GlassCard className="grid divide-y divide-fg/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {skillGroups.map((g, i) => {
              const Icon = icons[i];
              return (
                <div key={g.title} className="p-7">
                  <h3 className="flex items-center gap-2 font-display text-xl">
                    <Icon size={18} className="text-a1" />
                    {g.title}
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s.name} className="flex items-center gap-2.5 rounded-2xl border border-fg/10 py-1.5 pl-1.5 pr-3.5 text-sm text-muted transition hover:border-a1/40 hover:text-fg">
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/90">
                          <img src={s.logo} alt="" className="h-5 w-5 object-contain" />
                        </span>
                        {s.name}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </GlassCard>
        </Reveal>
      </div>

      {/* Scroll-linked band: drifts sideways as you scroll */}
      <div ref={band} aria-hidden className="fade-x mt-24 overflow-hidden">
        <motion.div style={{ x }} className="flex w-max items-center whitespace-nowrap font-display text-5xl font-light text-fg/15 sm:text-7xl">
          {[...marquee, ...marquee].map((s, i) => (
            <span key={i} className="flex items-center gap-5 pr-14">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/90 opacity-60 sm:h-16 sm:w-16">
                <img src={s.logo} alt="" className="h-9 w-9 object-contain sm:h-10 sm:w-10" />
              </span>
              {s.name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
