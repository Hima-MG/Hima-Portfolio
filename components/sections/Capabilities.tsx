"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ease, Reveal, SectionLabel, SplitText } from "@/components/motion/primitives";
import { capabilities } from "@/data/site";

export default function Capabilities() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="build-title" className="section bg-bg-2">
      <div className="container-x">
        <SectionLabel n="02">What I build</SectionLabel>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="build-title" className="display text-[clamp(44px,7vw,120px)]">
            <SplitText lines={["SIX WAYS", "I SHIP."]} />
          </h2>
          <Reveal className="max-w-[380px] text-mute">
            Breadth is the point: the same engineer can take a product from database schema to motion design to app store.
          </Reveal>
        </div>

        <ul className="group/list mt-20 border-t border-ink/10">
          {capabilities.map((c, i) => (
            <motion.li
              key={c.n}
              initial={{ opacity: 0, y: reduce ? 0 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.8, ease, delay: (i % 3) * 0.06 }}
              className="group relative grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-3 border-b border-ink/10 py-8 md:grid-cols-[120px_1.2fr_1fr_auto] md:py-10"
            >
              <span aria-hidden className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-white transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
              <span className="relative transition-opacity duration-500 group-hover/list:opacity-35 group-hover:!opacity-100 display text-[clamp(40px,5vw,72px)] text-accent">{c.n}</span>
              <h3 className="relative transition-opacity duration-500 group-hover/list:opacity-35 group-hover:!opacity-100 font-display text-[clamp(24px,3vw,40px)] font-semibold tracking-tight md:pl-2">{c.title}</h3>
              <p className="relative transition-opacity duration-500 group-hover/list:opacity-35 group-hover:!opacity-100 col-span-2 text-mute md:col-span-1">{c.body}</p>
              <ul className="relative transition-opacity duration-500 group-hover/list:opacity-35 group-hover:!opacity-100 col-span-2 flex flex-wrap gap-2 md:col-span-1 md:justify-end">
                {c.tags.map((t) => (
                  <li key={t} className="rounded-full bg-bg px-3 py-1 font-alt text-[11px] font-semibold uppercase tracking-wider text-mute ring-1 ring-line">
                    {t}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
