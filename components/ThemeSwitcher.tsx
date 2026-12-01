"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Palette } from "lucide-react";

const themes = [
  { id: "aurora", label: "Aurora", from: "#2dd4bf", to: "#818cf8" },
  { id: "daylight", label: "Daylight", from: "#0d9488", to: "#4f46e5" },
  { id: "ember", label: "Ember", from: "#fb923c", to: "#f472b6" },
];

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState("aurora");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "aurora");
  }, []);

  const pick = (id: string) => {
    document.documentElement.dataset.theme = id;
    try { localStorage.setItem("theme", id); } catch {}
    setTheme(id);
    setOpen(false);
  };

  return (
    // The wrapper keeps a fixed 40x40 size, so the navbar never shifts when the pill grows.
    <div className="group relative h-10 w-10">
      <button
        aria-label="Choose your vibe"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="absolute right-0 top-0 isolate flex h-10 items-center overflow-hidden rounded-full text-muted transition-colors duration-300 group-hover:text-bg group-has-[:focus-visible]:text-bg"
      >
        {/* Gradient background that fades in */}
        <span
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-a1 to-a2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100"
        />

        {/* Text that expands to the left */}
        <span className="max-w-0 overflow-hidden whitespace-nowrap pl-0 text-sm font-medium opacity-0 transition-all duration-300 ease-out group-hover:max-w-[9rem] group-hover:pl-4 group-hover:opacity-100 group-has-[:focus-visible]:max-w-[9rem] group-has-[:focus-visible]:pl-4 group-has-[:focus-visible]:opacity-100">
          Choose your vibe
        </span>

        {/* Icon: same size, drifts slightly right */}
        <span className="grid h-10 w-10 shrink-0 place-items-center transition-transform duration-300 group-hover:translate-x-1 group-has-[:focus-visible]:translate-x-1">
          <Palette size={18} />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-12 w-44 rounded-2xl border border-fg/10 bg-bg/95 p-1.5 shadow-2xl backdrop-blur"
          >
            {themes.map((t) => (
              <button key={t.id} onClick={() => pick(t.id)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition hover:bg-fg/5">
                <span className="h-4 w-4 rounded-full" style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }} />
                {t.label}
                {theme === t.id && <Check size={14} className="ml-auto text-a1" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}