import type { ReactNode } from "react";

export function Browser({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[14px] bg-white shadow-soft ring-1 ring-line ${className}`}>
      <div className="flex items-center gap-2 border-b border-line bg-bg px-3 py-2.5">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-ink/10" />)}
        </span>
        <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 text-[10px] text-mute ring-1 ring-line">{url}</span>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

export function Phone({ children, className = "", dark }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={`relative aspect-[9/19.5] w-[200px] rounded-[34px] bg-ink p-[7px] shadow-soft ${className}`}>
      <div className={`relative h-full overflow-hidden rounded-[28px] ${dark ? "bg-dark text-white" : "bg-white"}`}>
        <span className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-ink" />
        <div className="h-full pt-8">{children}</div>
      </div>
    </div>
  );
}

export function Laptop({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="rounded-t-[14px] bg-ink p-2 pb-3">
        <div className="aspect-[16/10] overflow-hidden rounded-[6px] bg-white">{children}</div>
      </div>
      <div className="mx-[-6%] h-3 rounded-b-[10px] bg-gradient-to-b from-[#cfd6df] to-[#aab3bf]" />
    </div>
  );
}

/** Generic skeleton line used inside mockups. */
export const Bar = ({ w, c = "bg-ink/10", h = "h-2" }: { w: string; c?: string; h?: string }) => <span className={`block rounded-full ${h} ${c}`} style={{ width: w }} />;
