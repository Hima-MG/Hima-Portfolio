"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button, SplitText, ease } from "@/components/motion/primitives";
import { site } from "@/data/site";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false, loading: () => null });

const labels = [
  { t: "Next.js", c: "left-[6%] top-[18%]" },
  { t: "Supabase", c: "right-[4%] top-[28%]" },
  { t: "AI workflows", c: "left-[0%] bottom-[30%]" },
  { t: "Flutter", c: "right-[10%] bottom-[16%]" },
  { t: "Automation", c: "left-[34%] top-[4%]" },
  { t: "Three.js", c: "left-[38%] bottom-[4%]" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [env, setEnv] = useState<{ ready: boolean; mobile: boolean }>({ ready: false, mobile: false });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    // defer the 3D bundle until the main thread is idle so it never blocks first paint
    const go = () => setEnv({ ready: true, mobile: window.innerWidth < 768 });
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(go);
    else setTimeout(go, 300);
  }, []);

  return (
    <section ref={ref} id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div aria-hidden className="absolute -right-40 top-10 h-[640px] w-[640px] rounded-full bg-soft/70 blur-3xl" />

      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full bg-white/80 py-1.5 pl-1.5 pr-4 ring-1 ring-line backdrop-blur"
          >
            <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-soft">
              <span className="absolute h-2 w-2 animate-ping rounded-full bg-accent/60" />
              <span className="h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="eyebrow !tracking-[0.16em] !text-ink">{site.roles.join(" · ")}</span>
          </motion.div>

          <h1 className="display text-[clamp(56px,15vw,128px)] lg:text-[clamp(64px,8.4vw,168px)]">
            <SplitText lines={["BUILDING", "WHAT'S", "NEXT."]} inView={false} delay={0.35} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.9 }}
            className="mt-8 max-w-[520px] text-lg leading-relaxed text-mute md:text-xl"
          >
            I&apos;m Hima — a software engineer building full-stack products, intelligent systems and meaningful digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.05 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Button href="#work">Explore my work</Button>
            <Button href="#contact" variant="light">Let&apos;s connect</Button>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: sceneY }} className="relative aspect-square w-full max-lg:mx-auto max-lg:max-w-[520px]">
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={env.ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.4, ease }}
          >
            {env.ready && <HeroScene mobile={env.mobile} still={!!reduce} />}
          </motion.div>
          {labels.map((l, i) => (
            <motion.span
              key={l.t}
              aria-hidden
              className={`absolute ${l.c} rounded-full bg-white/85 px-3 py-1.5 font-alt text-[11px] font-semibold uppercase tracking-[0.14em] text-ink shadow-soft ring-1 ring-line backdrop-blur max-sm:hidden`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: reduce ? 0 : [0, -8, 0] }}
              transition={{ opacity: { delay: 1.2 + i * 0.1, duration: 0.6 }, y: { delay: 1.2 + i * 0.1, duration: 5 + i, repeat: Infinity, ease: "easeInOut" } }}
            >
              {l.t}
            </motion.span>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-mute"
      >
        <span className="eyebrow !text-[10px]">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-ink/15">
          <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-ink" animate={reduce ? {} : { y: ["-100%", "200%"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
        </span>
      </motion.a>
    </section>
  );
}
