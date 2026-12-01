"use client";
import { motion } from "framer-motion";
import { Facebook, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { ease } from "@/lib/motion";

// To add a network (Instagram, X, YouTube...), import its icon from lucide-react and add a line here.
const links = [
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: profile.facebook, label: "Facebook", Icon: Facebook },
  { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
];

export default function FloatingSocials() {
  return (
    <div className="fixed right-2 top-1/2 z-40 -translate-y-1/2 sm:right-5">
      <motion.ul
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.8, ease }}
        className="flex flex-col gap-1 rounded-full bg-gradient-to-b from-a1 to-a2 p-1 shadow-[0_10px_40px_-8px_rgb(var(--a1)/0.8)]"
      >
        {links.map(({ href, label, Icon }) => (
          <li key={label} className="group relative">
            <a
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-full text-bg/80 transition hover:scale-110 hover:bg-bg/20 hover:text-bg sm:h-10 sm:w-10"
            >
              <Icon size={18} />
            </a>
            <span className="pointer-events-none absolute right-12 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-lg border border-fg/10 bg-bg/95 px-2.5 py-1 text-xs opacity-0 transition group-hover:opacity-100 sm:block">
              {label}
            </span>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
