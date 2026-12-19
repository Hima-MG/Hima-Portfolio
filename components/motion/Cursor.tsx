"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

const Q = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(Q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Desktop-only follower cursor. Grows over links/buttons, shows a label over [data-cursor-label]. */
export default function Cursor() {
  const on = useSyncExternalStore(subscribe, () => window.matchMedia(Q).matches, () => false);
  const [state, setState] = useState<{ hover: boolean; label: string | null }>({ hover: false, label: null });
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 });

  useEffect(() => {
    if (!on) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      const lab = t?.closest<HTMLElement>("[data-cursor-label]");
      const hov = t?.closest("a, button, [data-cursor='hover'], input, select, textarea");
      setState((s) => {
        const label = lab?.dataset.cursorLabel ?? null;
        const hover = !!hov || !!lab;
        return s.label === label && s.hover === hover ? s : { hover, label };
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [on, x, y]);

  if (!on) return null;
  const size = state.label ? 96 : state.hover ? 44 : 12;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full font-alt text-[11px] font-semibold uppercase tracking-widest text-white"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: size,
        height: size,
        backgroundColor: state.label ? "#151A23" : state.hover ? "rgba(108,159,245,0.18)" : "#151A23",
        border: state.hover && !state.label ? "1px solid rgba(108,159,245,0.9)" : "0px solid transparent",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {state.label}
    </motion.div>
  );
}
