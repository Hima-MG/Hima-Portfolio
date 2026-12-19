"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ease } from "@/components/motion/primitives";

/** Animated pipeline: steps light up in sequence, a pulse travels the line. */
export default function Flow({ title, steps, tone, dark }: { title: string; steps: string[]; tone: string; dark?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <figure className={`rounded-[24px] p-6 md:p-8 ${dark ? "bg-white/[0.04] ring-1 ring-white/10" : "bg-white ring-1 ring-line"}`}>
      <figcaption className={`eyebrow mb-6 ${dark ? "!text-white/50" : ""}`}>{title}</figcaption>
      <ol className="relative flex flex-wrap gap-y-4 md:flex-nowrap">
        {steps.map((s, i) => (
          <motion.li
            key={s}
            className="relative flex flex-1 items-center"
            initial={{ opacity: 0, y: reduce ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease, delay: i * 0.12 }}
          >
            <span className="relative z-10 flex flex-col items-start gap-2 pr-3">
              <motion.span
                className="flex h-9 w-9 items-center justify-center rounded-full font-alt text-[11px] font-bold"
                initial={{ backgroundColor: dark ? "rgba(255,255,255,.08)" : "#EEF3F8", color: dark ? "#fff" : "#151A23" }}
                whileInView={{ backgroundColor: tone, color: "#fff" }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.18, duration: 0.4 }}
              >
                {String(i + 1).padStart(2, "0")}
              </motion.span>
              <span className={`whitespace-nowrap font-alt text-[12px] font-semibold ${dark ? "text-white/80" : ""}`}>{s}</span>
            </span>
            {i < steps.length - 1 && (
              <span className={`absolute left-10 right-1 top-[18px] h-px overflow-hidden max-md:hidden ${dark ? "bg-white/10" : "bg-ink/10"}`}>
                {!reduce && (
                  <motion.span
                    className="absolute inset-y-0 w-10"
                    style={{ background: `linear-gradient(90deg, transparent, ${tone}, transparent)` }}
                    animate={{ x: ["-40px", "200px"] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.25, ease: "easeInOut" }}
                  />
                )}
              </span>
            )}
          </motion.li>
        ))}
      </ol>
    </figure>
  );
}
