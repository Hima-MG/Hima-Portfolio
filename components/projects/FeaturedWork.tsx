"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projects, type Project } from "@/data/projects";
import { ease, Parallax, Reveal, SectionLabel, SplitText } from "@/components/motion/primitives";
import ProjectVisual, { mobileScreens } from "./ProjectVisual";
import { Phone } from "./Frames";
import Flow from "./Flow";
import StatusPill from "./StatusPill";

type Layout = "left" | "right" | "wide" | "dark";
const layouts: Record<string, Layout> = {
  "channeliam-crm": "wide",
  "likah-design-preview-studio": "dark",
  "swaranjanam-lms": "right",
  "channeliam-audience-intelligence": "left",
  "youtube-comment-intelligence": "right",
  "whatsapp-api-dashboard": "wide",
  "task-management-system": "left",
  iamnisha: "right",
  shepower: "left",
};

function Meta({ p, dark }: { p: Project; dark?: boolean }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span className={`mono text-xs ${dark ? "text-white/50" : "text-mute"}`}>{p.n} / 10</span>
        <StatusPill s={p.status} dark={dark} />
      </div>
      <p className="eyebrow mt-6" style={{ color: p.tone }}>{p.category}</p>
      <h3 className="display mt-3 text-[clamp(40px,5vw,80px)]">{p.title}</h3>
      <p className={`mt-5 max-w-[520px] text-lg leading-relaxed ${dark ? "text-white/60" : "text-mute"}`}>{p.summary}</p>
      <ul className={`mt-6 grid max-w-[520px] grid-cols-2 gap-x-6 gap-y-2 text-[14px] ${dark ? "text-white/75" : ""}`}>
        {p.features.slice(0, 6).map((f) => (
          <li key={f} className="flex items-start gap-2"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ background: p.tone }} />{f}</li>
        ))}
      </ul>
      <p className={`mono mt-6 text-xs ${dark ? "text-white/45" : "text-mute"}`}>{p.tech.join("  ·  ")}</p>
      <Link
        href={`/work/${p.slug}`}
        className={`group mt-8 inline-flex items-center gap-3 border-b pb-1 font-alt text-[13px] font-semibold uppercase tracking-[0.14em] ${dark ? "border-white/30" : "border-ink/30"}`}
      >
        View case study <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        <span className="sr-only">: {p.title}</span>
      </Link>
    </div>
  );
}

function VisualReveal({ p }: { p: Project }) {
  const reduce = useReducedMotion();
  return (
    <Link href={`/work/${p.slug}`} data-cursor-label="View" aria-label={`Open ${p.title} case study`} className="group block">
      <motion.div
        initial={reduce ? false : { clipPath: "inset(12% 8% 12% 8% round 28px)", opacity: 0.4 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.2, ease }}
        className="rounded-[28px] p-5 transition-colors duration-500 md:p-10"
        style={{ background: `${p.tone}14` }}
      >
        <div className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.025] group-hover:-rotate-[0.4deg]">
          <ProjectVisual p={p} />
        </div>
      </motion.div>
    </Link>
  );
}

function Row({ p }: { p: Project }) {
  const l = layouts[p.slug] ?? "left";
  if (l === "wide")
    return (
      <article className="container-x py-16 md:py-24">
        <VisualReveal p={p} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <Meta p={p} />
          {p.flow && <Reveal className="self-end"><Flow {...p.flow} tone={p.tone} /></Reveal>}
        </div>
      </article>
    );
  if (l === "dark")
    return (
      <article className="my-16 bg-dark py-24 text-white md:my-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Meta p={p} dark />
          <Parallax offset={40}><ProjectVisual p={p} /></Parallax>
        </div>
        {p.flow && <div className="container-x mt-16"><Flow {...p.flow} tone={p.tone} dark /></div>}
      </article>
    );
  return (
    <article className={`container-x grid items-center gap-12 py-16 md:py-24 ${l === "right" ? "lg:grid-cols-[0.85fr_1.15fr] lg:[&>*:first-child]:order-2" : "lg:grid-cols-[1.15fr_0.85fr]"}`}>
      <VisualReveal p={p} />
      <Reveal><Meta p={p} /></Reveal>
    </article>
  );
}

/** SkillLink: dedicated horizontal phone gallery. */
function MobileShowcase({ p }: { p: Project }) {
  const box = useRef<HTMLDivElement>(null);
  return (
    <article className="overflow-hidden bg-bg-2 py-24 md:py-32">
      <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal><Meta p={p} /></Reveal>
        <div ref={box} className="relative min-w-0">
          <p className="eyebrow mb-6">Drag to explore screens →</p>
          <motion.ul
            drag="x"
            dragConstraints={box}
            className="flex w-max cursor-grab gap-6 pb-6 active:cursor-grabbing"
            aria-label="SkillLink app screens"
          >
            {mobileScreens.map((s, i) => (
              <motion.li key={s.h} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease, delay: i * 0.1 }}>
                <Phone className="!w-[220px]">
                  <div className="space-y-2 p-3 text-[10px]"><b className="text-[13px]">{s.h}</b>{s.body(p.tone)}</div>
                </Phone>
                <p className="mt-4 font-alt text-[12px] font-semibold uppercase tracking-wider text-mute">{s.h}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-[clamp(96px,14vw,180px)]">
      <div className="container-x">
        <SectionLabel n="03">Selected work</SectionLabel>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="work-title" className="display text-[clamp(52px,9vw,150px)]">
            <SplitText lines={["REAL PRODUCTS,", "REALLY SHIPPED."]} />
          </h2>
          <Reveal className="max-w-[380px] text-mute">
            Ten products across SaaS, AI, automation, edtech, web and mobile. Interfaces below are coded compositions of each product&apos;s real feature set.
          </Reveal>
        </div>
      </div>
      {projects.map((p) => (p.visual === "mobile" ? <MobileShowcase key={p.slug} p={p} /> : <Row key={p.slug} p={p} />))}
    </section>
  );
}
