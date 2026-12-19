"use client";

import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { archive, type Filter } from "@/data/projects";
import { ease, Reveal, SectionLabel, SplitText } from "@/components/motion/primitives";
import StatusPill from "./StatusPill";

const filters: ("ALL" | Filter)[] = ["ALL", "WEB", "FULL-STACK", "AI", "AUTOMATION", "MOBILE", "EDTECH"];

export default function Archive() {
  const [f, setF] = useState<(typeof filters)[number]>("ALL");
  const items = archive.filter((a) => f === "ALL" || a.filters.includes(f));
  return (
    <section aria-labelledby="archive-title" className="section">
      <div className="container-x">
        <SectionLabel n="05">Project archive</SectionLabel>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="archive-title" className="display text-[clamp(44px,7vw,112px)]">
            <SplitText lines={["THE FULL", "INDEX."]} />
          </h2>
          <Reveal className="max-w-[380px] text-mute">Everything else I&apos;ve built or shipped — websites, automations, apps and internal systems.</Reveal>
        </div>

        <LayoutGroup>
          <div role="toolbar" aria-label="Filter projects" className="scrollbar-none -mx-5 mt-14 flex gap-2 overflow-x-auto px-5">
            {filters.map((x) => (
              <button
                key={x}
                type="button"
                aria-pressed={f === x}
                onClick={() => setF(x)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 font-alt text-[12px] font-semibold tracking-[0.14em] transition-colors ${f === x ? "text-white" : "text-mute ring-1 ring-line hover:text-ink"}`}
              >
                {f === x && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                {x}
              </button>
            ))}
          </div>

          <p className="sr-only" aria-live="polite">{items.length} projects shown</p>
          <motion.ul layout className="mt-10 border-t border-ink/10">
            <AnimatePresence initial={false} mode="popLayout">
              {items.map((a) => {
                const inner = (
                  <>
                    <span className="font-display text-xl font-semibold tracking-tight md:text-2xl">{a.name}</span>
                    <span className="eyebrow !tracking-[0.14em]">{a.category}</span>
                    <span className="text-[14px] text-mute md:col-span-1">{a.body}</span>
                    <span className="mono text-[11px] text-mute">{a.tech.join(" · ")}</span>
                    <span className="flex items-center gap-3 md:justify-end">
                      <StatusPill s={a.status} />
                      {a.href && <span aria-hidden className="text-lg transition-transform group-hover:translate-x-1">↗</span>}
                    </span>
                  </>
                );
                const cls = "group grid gap-2 py-6 md:grid-cols-[1.3fr_0.7fr_1.6fr_1fr_auto] md:items-center md:gap-6 transition-colors hover:bg-white -mx-4 px-4 rounded-xl";
                return (
                  <motion.li
                    key={a.name}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease }}
                    className="border-b border-ink/10"
                  >
                    {a.href ? (
                      a.href.startsWith("/") ? (
                        <Link href={a.href} className={cls}>{inner}</Link>
                      ) : (
                        <a href={a.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}<span className="sr-only">(opens in new tab)</span></a>
                      )
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
