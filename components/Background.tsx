"use client";
import { motion } from "framer-motion";

const blobs = [
  { c: "a1", cls: "-left-32 -top-40 h-[34rem] w-[34rem]", x: [0, 80, 0], y: [0, 60, 0], d: 22 },
  { c: "a2", cls: "-right-40 top-1/3 h-[38rem] w-[38rem]", x: [0, -90, 0], y: [0, 80, 0], d: 28 },
  { c: "a1", cls: "-bottom-48 left-1/4 h-[30rem] w-[30rem]", x: [0, 70, 0], y: [0, -60, 0], d: 25 },
];

const grid = "radial-gradient(ellipse at center, black 30%, transparent 75%)";

export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full opacity-[0.22] blur-[120px] ${b.cls}`}
          style={{ background: `rgb(var(--${b.c}))` }}
          animate={{ x: b.x, y: b.y }}
          transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(rgb(var(--fg)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--fg)) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: grid,
          WebkitMaskImage: grid,
        }}
      />
    </div>
  );
}
