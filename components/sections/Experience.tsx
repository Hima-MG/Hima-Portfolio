"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { experience } from "@/data/experience";
import { ease, Reveal, SectionLabel, SplitText } from "@/components/motion/primitives";

export default function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <section id="experience" aria-labelledby="exp-title" className="section bg-bg-2">
      <div className="container-x grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionLabel n="06">Experience</SectionLabel>
          <h2 id="exp-title" className="display text-[clamp(44px,7vw,112px)] lg:sticky lg:top-32">
            <SplitText lines={["OWNERSHIP,", "END TO END."]} />
          </h2>
        </div>

        <ul className="border-t border-ink/10">
          {experience.map((r, i) => {
            const isOpen = open === i;
            const id = `exp-${i}`;
            return (
              <li key={r.role + r.company} className="border-b border-ink/10">
                <Reveal delay={i * 0.06}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 py-8 text-left"
                    >
                      <span>
                        <span className="block font-display text-[clamp(24px,2.8vw,38px)] font-semibold leading-tight tracking-tight">{r.role}</span>
                        <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-mute">
                          <span className="font-semibold text-ink">{r.company}</span>
                          <span aria-hidden>·</span>
                          <span className="mono text-xs">{r.period ?? "Current"}</span>
                          <span className="rounded-full bg-white px-2.5 py-0.5 font-alt text-[10px] font-semibold uppercase tracking-wider ring-1 ring-line">{r.type}</span>
                        </span>
                      </span>
                      <span className={`flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-ink/15 transition-all duration-500 group-hover:bg-ink group-hover:text-white ${isOpen ? "rotate-45 bg-ink text-white" : ""}`} aria-hidden>+</span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={id}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease }}
                        className="overflow-hidden"
                      >
                        <ul className="space-y-3 pb-8 pr-14 text-mute">
                          {r.points.map((pt) => (
                            <li key={pt} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1 w-3 shrink-0 bg-accent" />{pt}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
