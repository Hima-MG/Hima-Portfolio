"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ease } from "./primitives";

/** Short intro loader — shown once per session, skipped for reduced motion. */
export default function Loader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("hm-intro") || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const r = requestAnimationFrame(() => setShow(false));
      return () => cancelAnimationFrame(r);
    }
    sessionStorage.setItem("hm-intro", "1");
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1100);
      setCount(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setShow(false), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          aria-hidden
          data-loader
          className="fixed inset-0 z-[200] flex items-end justify-between bg-dark p-6 text-white md:p-12"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease }}
        >
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease }}>
            <p className="eyebrow !text-white/50">Software Engineer</p>
            <p className="display mt-3 text-5xl md:text-7xl">Hima MG</p>
          </motion.div>
          <p className="display mono text-6xl tabular-nums text-accent md:text-9xl">{String(count).padStart(3, "0")}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
