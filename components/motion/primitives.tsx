"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef, type ReactNode } from "react";

export const ease = [0.16, 1, 0.3, 1] as const;

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

const charV: Variants = {
  hidden: { y: "110%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 0.9, ease, delay: i * 0.025 } }),
};

/** Character-by-character masked reveal. Each line is a string; screen readers get the plain text. */
export function SplitText({ lines, className, delay = 0, inView = true }: { lines: string[]; className?: string; delay?: number; inView?: boolean }) {
  const reduce = useReducedMotion();
  let idx = Math.round(delay / 0.025);
  const trigger = inView ? { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } } : { animate: "show" };
  return (
    <span className={className} aria-label={lines.join(" ")} role="text">
      {lines.map((line, li) => (
        <span key={li} aria-hidden className="block overflow-hidden whitespace-nowrap pb-[0.08em]">
          <motion.span className="inline-block" initial={reduce ? false : "hidden"} {...trigger}>
            {line.split("").map((c, ci) => (
              <motion.span key={ci} custom={idx++} variants={charV} className="inline-block whitespace-pre">
                {c}
              </motion.span>
            ))}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Element drifts toward the pointer. Disabled for touch & reduced motion. */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className ?? ""}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/** Vertical parallax driven by the element's scroll position. */
export function Parallax({ children, offset = 80, className }: { children: ReactNode; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [offset, -offset]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

export function Button({ href, children, variant = "dark", external }: { href: string; children: ReactNode; variant?: "dark" | "light"; external?: boolean }) {
  const cls =
    variant === "dark"
      ? "bg-ink text-white hover:bg-accent"
      : "bg-white/70 text-ink ring-1 ring-line hover:ring-ink/30 backdrop-blur";
  return (
    <Magnetic>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        data-cursor="hover"
        className={`group inline-flex items-center gap-3 rounded-full px-7 py-4 font-alt text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${cls}`}
      >
        {children}
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </a>
    </Magnetic>
  );
}

export function SectionLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <Reveal className="mb-10 flex items-center gap-4">
      <span className="mono text-xs text-accent">{n}</span>
      <span className="h-px w-10 bg-ink/20" />
      <span className="eyebrow">{children}</span>
    </Reveal>
  );
}
