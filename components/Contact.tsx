"use client";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Check, Github, Linkedin, Loader2, Mail, Send } from "lucide-react";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

const SERVICE = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const field =
  "w-full rounded-2xl border border-fg/10 bg-fg/5 px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-a1/60 focus:bg-fg/[0.07]";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = form.current;
    if (!el) return;
    // No EmailJS keys yet: fall back to the visitor's mail app.
    if (!SERVICE || !TEMPLATE || !KEY) {
      const d = new FormData(el);
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Message from ${d.get("name")}`)}&body=${encodeURIComponent(String(d.get("message")))}`;
      return;
    }
    setStatus("sending");
    try {
      await emailjs.sendForm(SERVICE, TEMPLATE, el, { publicKey: KEY });
      setStatus("sent");
      el.reset();
    } catch {
      setStatus("error");
    }
  }

  const links = [
    { href: `mailto:${profile.email}`, label: profile.email, Icon: Mail },
    { href: profile.github, label: "GitHub", Icon: Github },
    { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  ];

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal className="grid gap-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <h2 className="font-display text-4xl font-light tracking-tight sm:text-5xl">Let’s build something together</h2>
          <p className="mt-5 max-w-sm leading-relaxed text-muted">
            Have a role, a project or a question? Send a message and I’ll reply within a couple of days.
          </p>
          <ul className="mt-8 space-y-3">
            {links.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} className="inline-flex items-center gap-3 text-sm text-muted transition hover:text-a1">
                  <Icon size={16} /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <GlassCard className="p-7 md:col-span-3 md:p-8">
          <form ref={form} onSubmit={onSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block text-muted">Name</span>
                <input name="name" required autoComplete="name" placeholder="Enter Your Name" className={field} />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block text-muted">Email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="abc@example.com" className={field} />
              </label>
            </div>
            <label className="block text-sm">
              <span className="mb-1.5 block text-muted">Message</span>
              <textarea name="message" required rows={5} placeholder="Tell me about your project" className={`${field} resize-none`} />
            </label>
            <button
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-a1 to-a2 px-6 py-3 text-sm font-semibold text-bg transition hover:-translate-y-0.5 disabled:opacity-60"
            >
              {status === "sending" ? <Loader2 size={16} className="animate-spin" /> : status === "sent" ? <Check size={16} /> : <Send size={16} />}
              {status === "sending" ? "Sending" : status === "sent" ? "Message sent" : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="min-h-5 text-sm text-muted">
              {status === "sent" && "Thanks! I’ll reply within a couple of days."}
              {status === "error" && "The message didn’t send. Please try again or email me directly."}
            </p>
          </form>
        </GlassCard>
      </Reveal>
    </section>
  );
}
