"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Parallax, Reveal, SectionLabel, SplitText } from "@/components/motion/primitives";
import { journey } from "@/data/site";

/** Scroll-scrubbed statement: each word brightens as it passes. */
function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="display max-w-[1200px] text-[clamp(36px,5.6vw,88px)] !leading-[1.02]">
      {words.map((w, i) => (
        <Word key={i} w={w} p={scrollYProgress} r={[i / words.length, (i + 1) / words.length]} still={!!reduce} />
      ))}
    </p>
  );
}
function Word({ w, p, r, still }: { w: string; p: ReturnType<typeof useScroll>["scrollYProgress"]; r: [number, number]; still: boolean }) {
  const o = useTransform(p, r, [0.14, 1]);
  return (
    <motion.span style={{ opacity: still ? 1 : o }} className={/MATTER|INTELLIGENT|DIGITAL/.test(w) ? "text-accent" : ""}>
      {w}{" "}
    </motion.span>
  );
}

export default function About() {
  return (
    <section id="about" className="section relative">
      <div className="container-x">
        <SectionLabel n="01">Introduction</SectionLabel>
        <Statement text="I BUILD DIGITAL EXPERIENCES, INTELLIGENT SYSTEMS & PRODUCTS THAT MATTER." />
        <Reveal className="mt-10 max-w-[640px] text-lg leading-relaxed text-mute md:text-xl">
          From full-stack applications and AI-powered intelligence systems to business automation and immersive digital experiences, I turn complex ideas into functional technology.
        </Reveal>

        <div className="mt-32 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(44px,6vw,96px)]">
              <SplitText lines={["MORE THAN", "JUST CODE."]} />
            </h2>
            <Parallax offset={50} className="mt-14 hidden lg:block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-dark p-8 text-white">
                <div aria-hidden className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_30%_20%,#6C9FF5,transparent_55%)]" />
                <pre className="mono relative text-[13px] leading-7 text-white/70">
{`const hima = {
  base:    "Kerala, India",
  builds:  ["products", "systems",
            "experiences"],
  across:  ["web", "mobile", "AI",
            "automation", "edtech"],
  loves:   ["bharatanatyam", "poetry",
            "cooking"],
};`}
                </pre>
                <p className="eyebrow absolute bottom-8 left-8 !text-white/50">Ideas → working products</p>
              </div>
            </Parallax>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal className="space-y-6 text-lg leading-relaxed text-mute md:text-xl">
              <p className="text-2xl leading-snug text-ink md:text-3xl">I enjoy turning ideas into functional products.</p>
              <p>
                My development journey has taken me across mobile applications, full-stack platforms, CRM systems, educational technology, AI intelligence tools, automation workflows and interactive websites.
              </p>
              <p>
                I work across the complete product development lifecycle — from understanding requirements and designing interfaces to building backend systems and connecting real-world integrations.
              </p>
            </Reveal>

            <ol className="relative mt-20 border-l border-ink/10">
              {journey.map((j, i) => (
                <li key={j.title} className="relative pb-12 pl-10 last:pb-0">
                  <Reveal delay={i * 0.08}>
                    <span aria-hidden className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-accent ring-4 ring-bg" />
                    <p className="mono text-xs text-accent">{j.year}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{j.title}</h3>
                    <p className="mt-2 text-mute">{j.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
