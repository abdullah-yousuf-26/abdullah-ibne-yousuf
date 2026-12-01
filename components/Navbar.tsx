"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";
import { nav, profile } from "@/lib/data";
import { ease } from "@/lib/motion";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-a1 to-a2" />
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease }}
          className="glass relative flex w-full max-w-3xl items-center justify-between rounded-full py-2 pl-5 pr-2"
        >
          <a href="#home" className="font-display text-xl font-medium">
            {profile.initials}<span className="text-a1">.</span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${active === n.id ? "text-fg" : "text-muted hover:text-fg"}`}
                >
                  {active === n.id && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-fg/10" />}
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <ThemeSwitcher />
            <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full md:hidden">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute left-0 right-0 top-14 rounded-3xl border border-fg/10 bg-bg/95 p-2 shadow-2xl md:hidden"
              >
                {nav.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-muted transition hover:bg-fg/5 hover:text-fg">
                      {n.label}
                    </a>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </motion.nav>
      </header>
    </>
  );
}
