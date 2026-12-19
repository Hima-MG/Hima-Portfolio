"use client";

import { motion, useReducedMotion } from "framer-motion";
import { stack } from "@/data/technologies";
import { teaching, beyond } from "@/data/site";
import { ease, Parallax, Reveal, SectionLabel, SplitText } from "@/components/motion/primitives";

export function Teaching() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="teach-title" className="section overflow-hidden">
      <div className="container-x grid gap-14 lg:grid-cols-2">
        <div>
          <SectionLabel n="07">Teaching & knowledge sharing</SectionLabel>
          <h2 id="teach-title" className="display text-[clamp(44px,6vw,100px)]">
            <SplitText lines={["LEARN IT.", "BUILD IT.", "PASS IT ON."]} />
          </h2>
        </div>
        <Reveal className="self-end text-lg leading-relaxed text-mute md:text-xl">{teaching.intro}</Reveal>
      </div>
      {/* two counter-scrolling marquees of topics */}
      <div className="mt-20 space-y-4" aria-label="Topics I teach">
        {[0, 1].map((row) => (
          <div key={row} className="flex overflow-hidden">
            <motion.ul
              className="flex shrink-0 gap-4 pr-4"
              animate={reduce ? {} : { x: row ? ["-50%", "0%"] : ["0%", "-50%"] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              {[...teaching.topics, ...teaching.topics].map((t, i) => (
                <li key={i} aria-hidden={i >= teaching.topics.length} className={`display shrink-0 rounded-full px-8 py-4 text-[clamp(22px,3vw,40px)] ${(i + row) % 3 === 0 ? "bg-ink text-white" : "bg-white ring-1 ring-line"}`}>
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section aria-labelledby="stack-title" className="section bg-dark text-white">
      <div className="container-x">
        <div className="[&_.eyebrow]:!text-white/50"><SectionLabel n="08">Technology</SectionLabel></div>
        <h2 id="stack-title" className="display text-[clamp(44px,7vw,112px)]">
          <SplitText lines={["THE TOOLKIT."]} />
        </h2>
        <div className="mt-16 grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((g, gi) => (
            <motion.div
              key={g.group}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, delay: gi * 0.08 }}
              className="group relative bg-dark p-8 md:p-10"
            >
              <span aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(circle_at_20%_0%,rgba(108,159,245,.22),transparent_60%)]" />
              <h3 className="relative flex items-center justify-between font-alt text-[12px] font-semibold uppercase tracking-[0.2em] text-white/50">
                {g.group}<span className="mono text-accent">0{gi + 1}</span>
              </h3>
              <ul className="relative mt-8 flex flex-wrap gap-2">
                {g.items.map((t, i) => (
                  <motion.li
                    key={t}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease, delay: 0.2 + gi * 0.05 + i * 0.04 }}
                    className="rounded-full bg-white/[0.06] px-4 py-2 text-[15px] ring-1 ring-white/10 transition-colors hover:bg-accent hover:text-dark"
                  >
                    {t}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Beyond() {
  return (
    <section aria-labelledby="beyond-title" className="section">
      <div className="container-x">
        <SectionLabel n="09">Beyond code</SectionLabel>
        <div className="grid gap-14 lg:grid-cols-12">
          <h2 id="beyond-title" className="display text-[clamp(44px,6.5vw,104px)] lg:col-span-7">
            <SplitText lines={["RHYTHM,", "WORDS &", "FLAVOUR."]} />
          </h2>
          <Reveal className="self-end text-lg leading-relaxed text-mute lg:col-span-5">
            The person behind the commits. Dance, writing and cooking are where I practise patience, precision and play — and they show up in how I build.
          </Reveal>
        </div>
        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {beyond.map((b, i) => (
            <Parallax key={b.title} offset={i % 2 ? 40 : 10}>
              <article className={`flex h-full flex-col justify-between rounded-[24px] p-8 ${i === 0 ? "bg-ink text-white" : i === 2 ? "bg-soft" : "bg-white ring-1 ring-line"} ${i % 2 ? "lg:mt-16" : ""}`}>
                <span className="display text-6xl text-accent/90">{["॰", "“", "✦", "∞"][i]}</span>
                <div className="mt-16">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{b.title}</h3>
                  <p className={`mt-3 ${i === 0 ? "text-white/60" : "text-mute"}`}>{b.body}</p>
                </div>
              </article>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}
