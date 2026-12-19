"use client";

import { useEffect, useRef } from "react";
import { SectionLabel, SplitText } from "@/components/motion/primitives";
import { process } from "@/data/site";

/** Sticky horizontal track scrubbed by GSAP ScrollTrigger on large screens; plain stack elsewhere. */
export default function Process() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;
    let ctx: { revert: () => void } | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const dist = () => (track.current!.scrollWidth - window.innerWidth) + 80;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: wrap.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
        });
        tl.to(track.current, { x: () => -dist(), ease: "none" }, 0).fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
          gsap.fromTo(el.querySelector("[data-num]"), { yPercent: 60, opacity: 0.2 }, {
            yPercent: 0, opacity: 1, ease: "power2.out",
            scrollTrigger: { trigger: el, containerAnimation: tl, start: "left 85%", end: "left 45%", scrub: true },
          });
        });
      }, wrap);
    })();
    return () => ctx?.revert();
  }, []);

  return (
    <section aria-labelledby="process-title" className="relative bg-dark text-white">
      <div ref={wrap} className="lg:h-[340vh]">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden">
          <div className="container-x pt-28 lg:pt-0">
            <div className="[&_.eyebrow]:!text-white/50">
              <SectionLabel n="04">How I work</SectionLabel>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="process-title" className="display text-[clamp(44px,7vw,112px)]">
                <SplitText lines={["IDEA TO", "PRODUCTION."]} />
              </h2>
              <p className="max-w-[360px] text-white/55">Six stages I take every product through — whether it&apos;s a landing page or a multi-workspace platform.</p>
            </div>
            <div className="mt-10 hidden h-px w-full bg-white/10 lg:block">
              <div ref={bar} className="h-px origin-left bg-accent" />
            </div>
          </div>

          <ol ref={track} className="container-x mt-12 grid gap-4 pb-28 lg:mt-14 lg:flex lg:w-max lg:max-w-none lg:gap-6 lg:pb-0 lg:pr-[20vw]">
            {process.map((s) => (
              <li key={s.n} data-step className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[24px] bg-white/[0.04] p-8 ring-1 ring-white/10 transition-colors duration-500 hover:bg-white/[0.07] lg:w-[400px] lg:shrink-0">
                <span data-num className="display block text-[120px] text-accent/90 lg:text-[150px]">{s.n}</span>
                <div>
                  <h3 className="font-display text-3xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-white/55">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
