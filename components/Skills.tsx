"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ─────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────── */
const heroTech = {
  name: "Flutter",
  category: "Core Specialization",
  tagline: "My primary technology. I build production-ready iOS, Android, and Web apps from a single Dart codebase.",
  initial: "F",
  color: "#54C5F8",
  glow: "rgba(84,197,248,0.18)",
  glowHover: "rgba(84,197,248,0.3)",
  border: "rgba(84,197,248,0.22)",
  borderHover: "rgba(84,197,248,0.55)",
  bg: "rgba(84,197,248,0.04)",
  bgHover: "rgba(84,197,248,0.075)",
};

const primaryStack = [
  {
    name: "Firebase",
    category: "Backend & Cloud",
    tagline: "Real-time data, auth, and cloud functions.",
    initial: "🔥",
    isEmoji: true,
    color: "#FF8A00",
    glow: "rgba(255,138,0,0.14)",
    glowHover: "rgba(255,138,0,0.26)",
    border: "rgba(255,138,0,0.14)",
    borderHover: "rgba(255,138,0,0.5)",
    bg: "rgba(255,138,0,0.025)",
    bgHover: "rgba(255,138,0,0.065)",
  },
  {
    name: "Next.js",
    category: "Web Framework",
    tagline: "Production-grade web platforms and portfolios.",
    initial: "N",
    isEmoji: false,
    color: "#E5E5E5",
    glow: "rgba(229,229,229,0.08)",
    glowHover: "rgba(229,229,229,0.14)",
    border: "rgba(255,255,255,0.1)",
    borderHover: "rgba(255,255,255,0.28)",
    bg: "rgba(255,255,255,0.02)",
    bgHover: "rgba(255,255,255,0.05)",
  },
  {
    name: "Supabase",
    category: "Backend & Database",
    tagline: "Postgres, real-time subscriptions, and row-level security.",
    initial: "⚡",
    isEmoji: true,
    color: "#3ECF8E",
    glow: "rgba(62,207,142,0.14)",
    glowHover: "rgba(62,207,142,0.26)",
    border: "rgba(62,207,142,0.14)",
    borderHover: "rgba(62,207,142,0.5)",
    bg: "rgba(62,207,142,0.025)",
    bgHover: "rgba(62,207,142,0.065)",
  },
];

const secondaryGroups: Array<{
  label: string;
  accent: string;
  items: Array<{ name: string; tag?: string }>;
}> = [
  {
    label: "Secondary Technologies",
    accent: "#3B82F6",
    items: [
      { name: "Dart" },
      { name: "React.js", tag: "Learning" },
      { name: "MySQL" },
      { name: "MongoDB" },
    ],
  },
  {
    label: "Tools",
    accent: "#8B5CF6",
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "REST APIs" },
    ],
  },
];

const foundational = [
  { name: "Machine Learning", tag: "Basics" },
  { name: "Artificial Intelligence", tag: "Basics" },
  { name: "Robotics", tag: "Basics" },
];

/* ─────────────────────────────────────────────────────────────
   HERO CARD — Flutter, the headline technology
───────────────────────────────────────────────────────────── */
function HeroCard({ delay, inView }: { delay: number; inView: boolean }) {
  const [hovered, setHovered] = useState(false);
  const tech = heroTech;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
      whileHover={{ y: -6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="skills-hero-card"
      style={{
        position: "relative",
        borderRadius: "var(--radius-xl)",
        border: `1.5px solid ${hovered ? tech.borderHover : tech.border}`,
        background: hovered ? tech.bgHover : tech.bg,
        padding: "clamp(32px, 4vw, 52px)",
        overflow: "hidden",
        cursor: "default",
        display: "flex",
        alignItems: "center",
        gap: "clamp(28px, 4vw, 48px)",
        marginBottom: "clamp(20px, 2.5vw, 28px)",
        boxShadow: hovered
          ? `0 40px 100px ${tech.glow}, 0 0 0 1px ${tech.borderHover}`
          : `0 24px 70px ${tech.glow}`,
        transition: "border-color 0.35s ease, background 0.35s ease, box-shadow 0.35s ease",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute", top: "-30%", right: "-8%",
          width: "340px", height: "340px",
          background: `radial-gradient(ellipse, ${hovered ? tech.glowHover : tech.glow} 0%, transparent 68%)`,
          pointerEvents: "none",
          transition: "background 0.4s ease",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute", top: 0, left: 0, height: "2px",
          width: hovered ? "100%" : "0%",
          background: `linear-gradient(90deg, transparent 0%, ${tech.color} 40%, ${tech.color} 60%, transparent 100%)`,
          transition: "width 0.6s cubic-bezier(0.4,0,0.2,1)",
        }}
      />

      {/* Badge */}
      <div
        style={{
          width: "84px", height: "84px",
          borderRadius: "22px",
          background: `${tech.color}1c`,
          border: `1.5px solid ${hovered ? tech.color + "55" : tech.color + "30"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
          transition: "border-color 0.3s, background 0.3s",
        }}
      >
        <span style={{
          fontSize: "36px", fontWeight: 900,
          color: tech.color, fontFamily: "monospace",
          letterSpacing: "-0.03em",
        }}>
          {tech.initial}
        </span>
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px", flexWrap: "wrap" }}>
          <span style={{
            fontFamily: "monospace",
            fontSize: "0.66rem",
            fontWeight: 700,
            letterSpacing: "0.13em",
            textTransform: "uppercase" as const,
            color: tech.color,
            padding: "4px 10px",
            borderRadius: "999px",
            border: `1px solid ${tech.color}40`,
            background: `${tech.color}14`,
          }}>
            {tech.category}
          </span>
        </div>

        <h3 style={{
          fontSize: "clamp(34px, 4vw, 52px)",
          fontWeight: 800,
          color: "#fff",
          letterSpacing: "-0.03em",
          lineHeight: 1.02,
          marginBottom: "12px",
        }}>
          {tech.name}
        </h3>

        <p style={{
          fontSize: "0.9375rem",
          color: "rgba(255,255,255,0.5)",
          lineHeight: 1.68,
          maxWidth: "460px",
        }}>
          {tech.tagline}
        </p>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────
   PRIMARY CARD
───────────────────────────────────────────────────────────── */
function PrimaryCard({
  tech,
  delay,
  inView,
}: {
  tech: typeof primaryStack[0];
  delay: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        position: "relative",
        borderRadius: "var(--radius-lg)",
        border: `1px solid ${hovered ? tech.borderHover : tech.border}`,
        background: hovered ? tech.bgHover : tech.bg,
        padding: "clamp(22px, 2.6vw, 32px)",
        overflow: "hidden",
        cursor: "default",
        boxShadow: hovered
          ? `0 24px 60px ${tech.glow}, 0 0 0 1px ${tech.borderHover}`
          : `0 0 0 0 transparent`,
        transition: "border-color 0.35s ease, background 0.35s ease, box-shadow 0.35s ease",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute", top: "-20%", right: "-10%",
          width: "160px", height: "160px",
          background: `radial-gradient(ellipse, ${hovered ? tech.glowHover : tech.glow} 0%, transparent 68%)`,
          pointerEvents: "none",
          transition: "background 0.4s ease",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute", top: 0, left: 0, height: "1px",
          width: hovered ? "100%" : "0%",
          background: `linear-gradient(90deg, transparent 0%, ${tech.color} 40%, ${tech.color} 60%, transparent 100%)`,
          transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)",
        }}
      />

      <div
        style={{
          width: "44px", height: "44px",
          borderRadius: "14px",
          background: `${tech.color}18`,
          border: `1px solid ${hovered ? tech.color + "40" : tech.color + "22"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: "20px", flexShrink: 0,
          transition: "border-color 0.3s, background 0.3s",
        }}
      >
        {tech.isEmoji ? (
          <span style={{ fontSize: "19px" }}>{tech.initial}</span>
        ) : (
          <span style={{
            fontSize: "18px", fontWeight: 900,
            color: tech.color, fontFamily: "monospace",
            letterSpacing: "-0.03em",
          }}>
            {tech.initial}
          </span>
        )}
      </div>

      <p style={{
        fontFamily: "monospace",
        fontSize: "0.6rem",
        fontWeight: 600,
        letterSpacing: "0.13em",
        textTransform: "uppercase" as const,
        color: `${tech.color}88`,
        marginBottom: "8px",
      }}>
        {tech.category}
      </p>

      <h3 style={{
        fontSize: "clamp(20px, 1.8vw, 24px)",
        fontWeight: 700,
        color: "#fff",
        letterSpacing: "-0.02em",
        lineHeight: 1.1,
        marginBottom: "10px",
      }}>
        {tech.name}
      </h3>

      <p style={{
        fontSize: "0.84rem",
        color: "rgba(255,255,255,0.4)",
        lineHeight: 1.62,
      }}>
        {tech.tagline}
      </p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────
   PILL
───────────────────────────────────────────────────────────── */
function SkillPill({
  name,
  tag,
  accent,
  delay,
  inView,
  muted = false,
}: {
  name: string;
  tag?: string;
  accent: string;
  delay: number;
  inView: boolean;
  muted?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "7px",
        padding: muted ? "6px 13px" : "7px 14px",
        borderRadius: "999px",
        fontSize: muted ? "0.78rem" : "0.8125rem",
        fontWeight: 500,
        border: `1px solid ${hovered && !muted ? accent + "40" : "rgba(255,255,255,0.07)"}`,
        background: hovered && !muted ? accent + "12" : "rgba(255,255,255,0.025)",
        color: muted
          ? "rgba(255,255,255,0.38)"
          : hovered ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.55)",
        cursor: "default",
        whiteSpace: "nowrap" as const,
        transition: "border-color 0.25s, background 0.25s, color 0.25s",
      }}
    >
      {name}
      {tag && (
        <span style={{
          fontSize: "0.6rem",
          fontWeight: 600,
          letterSpacing: "0.06em",
          textTransform: "uppercase" as const,
          color: muted ? "rgba(255,255,255,0.3)" : accent,
          padding: "2px 6px",
          borderRadius: "4px",
          background: muted ? "rgba(255,255,255,0.06)" : accent + "18",
          fontFamily: "monospace",
        }}>
          {tag}
        </span>
      )}
    </motion.span>
  );
}

/* ─────────────────────────────────────────────────────────────
   SECTION
───────────────────────────────────────────────────────────── */
export default function Skills() {
  const headerRef    = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const heroRef    = useRef(null);
  const heroInView = useInView(heroRef, { once: true, margin: "-80px" });

  const cardsRef    = useRef(null);
  const cardsInView = useInView(cardsRef, { once: true, margin: "-80px" });

  const secondaryRef    = useRef(null);
  const secondaryInView = useInView(secondaryRef, { once: true, margin: "-80px" });

  const foundationRef    = useRef(null);
  const foundationInView = useInView(foundationRef, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      style={{
        background: "#0A0A0A",
        paddingTop: "var(--section-pt)",
        paddingBottom: "var(--section-pb)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute", top: "10%", left: "50%",
          transform: "translateX(-50%)",
          width: "900px", height: "400px",
          background: "radial-gradient(ellipse, rgba(59,130,246,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>

        {/* ── Section Header ── */}
        <div ref={headerRef} style={{ marginBottom: "clamp(56px, 7vw, 80px)", maxWidth: "640px" }}>
          <motion.p
            className="label"
            initial={{ opacity: 0, y: 8 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Stack
          </motion.p>
          <motion.h2
            className="heading-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.08 }}
            style={{ marginBottom: "18px" }}
          >
            What I Build With
          </motion.h2>
          <motion.p
            className="body-lg"
            initial={{ opacity: 0, y: 14 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16 }}
            style={{ maxWidth: "520px" }}
          >
            A carefully chosen stack for building fast, scalable mobile and web products.
          </motion.p>
        </div>

        {/* ── Hero: Flutter ── */}
        <div ref={heroRef} style={{ maxWidth: "960px" }}>
          <HeroCard delay={0} inView={heroInView} />
        </div>

        {/* ── Primary 3-col Card Grid ── */}
        <div
          ref={cardsRef}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "clamp(12px, 1.5vw, 18px)",
            marginBottom: "clamp(56px, 7vw, 80px)",
            maxWidth: "960px",
          }}
          className="skills-primary-grid"
        >
          {primaryStack.map((tech, i) => (
            <PrimaryCard
              key={tech.name}
              tech={tech}
              delay={i * 0.08}
              inView={cardsInView}
            />
          ))}
        </div>

        {/* ── Divider ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={secondaryInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "clamp(40px,5vw,56px)" }}
          ref={secondaryRef}
        >
          <div style={{ height: "1px", flex: 1, background: "linear-gradient(to right, transparent, var(--border))" }} />
          <span style={{
            fontFamily: "monospace",
            fontSize: "0.65rem",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            color: "rgba(255,255,255,0.2)",
            whiteSpace: "nowrap",
          }}>
            Also in my toolkit
          </span>
          <div style={{ height: "1px", flex: 1, background: "linear-gradient(to left, transparent, var(--border))" }} />
        </motion.div>

        {/* ── Secondary Groups ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "clamp(24px, 3vw, 48px)",
            maxWidth: "960px",
          }}
          className="skills-secondary-grid"
        >
          {secondaryGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 16 }}
              animate={secondaryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + gi * 0.1 }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                <div style={{
                  width: "6px", height: "6px", borderRadius: "50%",
                  background: group.accent,
                  boxShadow: `0 0 8px ${group.accent}88`,
                }} />
                <span style={{
                  fontFamily: "monospace",
                  fontSize: "0.65rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase" as const,
                  color: "rgba(255,255,255,0.28)",
                }}>
                  {group.label}
                </span>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                {group.items.map((item, ii) => (
                  <SkillPill
                    key={item.name}
                    name={item.name}
                    tag={item.tag}
                    accent={group.accent}
                    delay={0.15 + gi * 0.1 + ii * 0.05}
                    inView={secondaryInView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Foundational Knowledge — visually separated, muted ── */}
        <motion.div
          ref={foundationRef}
          initial={{ opacity: 0 }}
          animate={foundationInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginTop: "clamp(48px,6vw,64px)", maxWidth: "960px" }}
        >
          <div style={{ height: "1px", background: "var(--border)", marginBottom: "24px" }} />
          <p style={{
            fontFamily: "monospace",
            fontSize: "0.62rem",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            color: "rgba(255,255,255,0.2)",
            marginBottom: "14px",
          }}>
            Foundational Knowledge
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
            {foundational.map((item, ii) => (
              <SkillPill
                key={item.name}
                name={item.name}
                tag={item.tag}
                accent="#666"
                delay={0.1 + ii * 0.05}
                inView={foundationInView}
                muted
              />
            ))}
          </div>
        </motion.div>

      </div>

      <style>{`
        @media (max-width: 640px) {
          .skills-hero-card {
            flex-direction: column !important;
            align-items: flex-start !important;
            text-align: left;
          }
          .skills-primary-grid {
            grid-template-columns: 1fr !important;
          }
          .skills-secondary-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 900px) and (min-width: 641px) {
          .skills-primary-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
