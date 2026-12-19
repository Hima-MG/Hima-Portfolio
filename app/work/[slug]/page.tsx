import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import ProjectVisual from "@/components/projects/ProjectVisual";
import Flow from "@/components/projects/Flow";
import StatusPill from "@/components/projects/StatusPill";
import { Reveal, SplitText } from "@/components/motion/primitives";
import Contact from "@/components/sections/Contact";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} — Hima MG`, description: p.summary },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];

  return (
    <main id="main">
      <header className="container-x pt-36 md:pt-44">
        <Link href="/#work" className="eyebrow inline-flex items-center gap-2 hover:text-ink">← All work</Link>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="mono text-xs text-mute">{p.n} / 10</span>
          <StatusPill s={p.status} />
        </div>
        <p className="eyebrow mt-6" style={{ color: p.tone }}>{p.category}</p>
        <h1 className="display mt-4 text-[clamp(52px,10vw,160px)]">
          <SplitText lines={[p.title]} inView={false} />
        </h1>
        <Reveal className="mt-8 max-w-[720px] text-xl leading-relaxed text-mute md:text-2xl">{p.summary}</Reveal>
      </header>

      <Reveal className="container-x mt-16">
        <div className="rounded-[32px] p-5 md:p-14" style={{ background: `${p.tone}14` }}>
          <ProjectVisual p={p} />
        </div>
      </Reveal>

      <section className="container-x section grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="space-y-10">
          <div>
            <h2 className="eyebrow">Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => <li key={t} className="rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-line">{t}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow">Status</h2>
            <p className="mt-4 text-mute">
              {p.status === "Live" ? "Publicly live." : p.status === "In use" ? "In active use by its team." : p.status === "Prototype" ? "Working prototype." : "In active development."}
            </p>
          </div>
          {p.links && (
            <div>
              <h2 className="eyebrow">Links</h2>
              <ul className="mt-4 space-y-2">
                {p.links.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer" className="border-b border-ink/30 pb-0.5">{l.label} ↗</a></li>)}
              </ul>
            </div>
          )}
        </div>
        <div>
          <h2 className="display text-[clamp(36px,4.5vw,64px)]">What it does</h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-[24px] bg-ink/10 sm:grid-cols-2">
            {p.features.map((f, k) => (
              <li key={f} className="flex items-baseline gap-4 bg-bg p-6">
                <span className="mono text-xs" style={{ color: p.tone }}>{String(k + 1).padStart(2, "0")}</span>
                <span className="text-lg">{f}</span>
              </li>
            ))}
          </ul>
          {p.flow && <div className="mt-12"><Flow {...p.flow} tone={p.tone} /></div>}
        </div>
      </section>

      <section className="container-x pb-32">
        <Link href={`/work/${next.slug}`} data-cursor-label="Next" className="group block border-t border-ink/10 pt-10">
          <span className="eyebrow">Next project</span>
          <span className="display mt-4 flex items-center justify-between text-[clamp(40px,7vw,120px)] transition-colors group-hover:text-accent">
            {next.title}<span aria-hidden className="transition-transform group-hover:translate-x-3">→</span>
          </span>
        </Link>
      </section>
      <Contact />
    </main>
  );
}
