"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";
import { ease } from "@/lib/motion";

const words = ["Building", "calm,", "considered", "web", "experiences."];
const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-screen items-center px-6 pb-20 pt-32">
      {/* Desktop portrait (xl and up) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.6, ease }}
        style={{ y: photoY }}
        className="absolute right-[7%] top-[22%] hidden xl:block"
      >
        <div aria-hidden className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-a1 to-a2 opacity-30 blur-3xl" />
        <div className="glass rounded-[2rem] p-3">
          <Image src={profile.photo} alt={profile.name} width={660} height={830} priority className="h-[26rem] w-[20.5rem] rounded-[1.5rem] object-cover" />
        </div>
      </motion.div>

      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-5xl">
        {/* Mobile avatar */}
        <Image src={profile.photo} alt={profile.name} width={224} height={224} priority className="mb-8 h-28 w-28 rounded-full object-cover ring-2 ring-a1/50 xl:hidden" />



        <p className="mt-8 font-display text-2xl font-light text-muted sm:text-4xl">
          Hi, I’m <span className="font-medium text-fg">{profile.name}</span>, a {profile.role.toLowerCase()}.
        </p>

        <h1
          aria-label={words.join(" ")}
          className="mt-5 max-w-4xl font-display text-[clamp(3rem,9vw,7.5rem)] font-light leading-[0.98] tracking-tight xl:max-w-2xl xl:text-[clamp(3rem,6vw,6.5rem)]"
        >
          {words.map((w, i) => (
            <span key={i} aria-hidden className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.3 + i * 0.09, ease }}>
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p {...fade(1)} className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          {profile.tagline}
        </motion.p>

        <motion.div {...fade(1.15)} className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-a1 to-a2 px-6 py-3 text-sm font-semibold text-bg transition hover:-translate-y-0.5">
            View my work
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a href="#contact" className="glass rounded-full px-6 py-3 text-sm font-medium transition hover:bg-fg/10">
            Get in touch
          </a>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.a href="#about" aria-label="Scroll down" animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="block text-muted">
          <ArrowDown size={20} />
        </motion.a>
      </div>
    </section>
  );
}
