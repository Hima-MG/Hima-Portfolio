"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { ease, Magnetic } from "@/components/motion/primitives";

export default function Navigation() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 400 && !open);
  });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-4 z-[70] px-4"
        animate={{ y: hidden ? -100 : 0 }}
        initial={{ y: -100 }}
        transition={{ duration: 0.5, ease }}
      >
        <nav aria-label="Primary" className="mx-auto flex max-w-[1360px] items-center justify-between rounded-full bg-white/75 py-2 pl-5 pr-2 shadow-soft ring-1 ring-line backdrop-blur-xl">
          <Link href="/#home" className="font-display text-[15px] font-bold tracking-tight">
            HIMA MG<span className="text-accent">.</span>
          </Link>
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`/#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className="relative block rounded-full px-4 py-2 font-alt text-[12px] font-semibold uppercase tracking-[0.14em] text-mute transition-colors hover:text-ink aria-[current]:text-ink"
                >
                  {active === id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-soft" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                  )}
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Magnetic className="hidden sm:inline-block">
              <a href={`mailto:${site.email}`} className="block rounded-full bg-ink px-5 py-2.5 font-alt text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent">
                Let&apos;s talk
              </a>
            </Magnetic>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-bg-2 md:hidden"
            >
              <span className={`absolute h-[1.5px] w-4 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-[1.5px] w-4 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[60] flex flex-col justify-end bg-bg px-6 pb-12 md:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.7, ease }}
          >
            <ul className="space-y-1">
              {nav.map(({ id, label }, i) => (
                <motion.li key={id} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease }}>
                  <a href={`/#${id}`} onClick={() => setOpen(false)} className="display flex items-baseline gap-4 py-1 text-6xl">
                    <span className="mono text-xs text-accent">0{i + 1}</span>
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={`mailto:${site.email}`} className="mt-10 text-mute">{site.email}</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
