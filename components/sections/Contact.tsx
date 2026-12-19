"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { site } from "@/data/site";
import { Magnetic, Reveal, SplitText } from "@/components/motion/primitives";

const links = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "GitHub", value: "Hima-MG", href: site.github, ext: true },
  { label: "LinkedIn", value: "Hima M G", href: site.linkedin, ext: true },
  { label: "Resume", value: "Download PDF", href: site.resume, download: true },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const radius = useTransform(scrollYProgress, [0, 0.5], reduce ? [0, 0] : [80, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], reduce ? [1, 1] : [0.94, 1]);
  const big = useTransform(scrollYProgress, [0.4, 1], reduce ? ["0%", "0%"] : ["30%", "0%"]);

  return (
    <section ref={ref} id="contact" aria-labelledby="contact-title" className="px-2 pb-2 md:px-3 md:pb-3">
      <motion.div style={{ borderRadius: radius, scale }} className="relative overflow-hidden bg-dark text-white">
        <div aria-hidden className="absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-accent/25 blur-[140px]" />
        <div className="container-x relative pt-[clamp(110px,16vw,200px)]">
          <p className="eyebrow !text-white/50">10 — Contact</p>
          <h2 id="contact-title" className="display mt-8 text-[clamp(56px,11vw,184px)]">
            <SplitText lines={["HAVE SOMETHING", "IN MIND?"]} />
          </h2>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-8">
            <Reveal className="max-w-[440px] text-xl text-white/60">Let&apos;s turn an idea into something meaningful.</Reveal>
            <Magnetic strength={0.25}>
              <a
                href={`mailto:${site.email}?subject=Let%27s%20build%20something`}
                className="group flex h-44 w-44 flex-col items-center justify-center rounded-full bg-accent text-center font-alt text-[13px] font-bold uppercase tracking-[0.14em] text-dark transition-transform duration-500 hover:scale-105 md:h-56 md:w-56"
              >
                Start a<br />conversation
                <span aria-hidden className="mt-2 text-xl transition-transform group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>
          </div>

          <ul className="mt-24 grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {links.map((l) => (
              <li key={l.label} className="border-b border-white/10 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
                <a
                  href={l.href}
                  {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(l.download ? { download: "Hima-MG-Resume.pdf" } : {})}
                  className="group block py-8 sm:px-6 lg:first:pl-0"
                >
                  <span className="eyebrow !text-white/40">{l.label}</span>
                  <span className="mt-3 flex items-center justify-between gap-3 text-lg">
                    <span className="truncate">{l.value}</span>
                    <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <footer className="container-x relative overflow-hidden border-t border-white/10 pt-10">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-white/45">
            <span>© {new Date().getFullYear()} Hima MG · {site.location}</span>
            <span>Designed & engineered by Hima — Next.js, Framer Motion, GSAP & Three.js</span>
            <a href="#home" className="hover:text-white">Back to top ↑</a>
          </div>
          <motion.p aria-hidden style={{ y: big }} className="display mt-6 select-none whitespace-nowrap text-center text-[22vw] !leading-[0.75] text-white/[0.06]">
            HIMA MG
          </motion.p>
        </footer>
      </motion.div>
    </section>
  );
}
