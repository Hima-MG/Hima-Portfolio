import type { Status } from "@/data/projects";

const dot: Record<Status, string> = { Live: "bg-emerald-500", "In use": "bg-accent", "In development": "bg-amber-500", Prototype: "bg-ink/40" };

export default function StatusPill({ s, dark }: { s: Status; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-alt text-[11px] font-semibold uppercase tracking-wider ${dark ? "bg-white/10 text-white/80" : "bg-white text-ink ring-1 ring-line"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot[s]}`} />
      {s}
    </span>
  );
}
