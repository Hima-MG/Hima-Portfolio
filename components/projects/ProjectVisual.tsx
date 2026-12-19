import Image from "next/image";
import type { Project } from "@/data/projects";
import { Bar, Browser, Laptop, Phone } from "./Frames";

/**
 * Coded interface compositions — illustrative of each product's real feature set.
 * Drop a screenshot into /public and set `image` on the project to replace the composition.
 */
export default function ProjectVisual({ p }: { p: Project }) {
  if (p.image)
    return (
      <Browser url={`${p.slug}.app`}>
        <Image src={p.image} alt={`${p.title} interface`} width={1600} height={1000} sizes="(min-width:1024px) 60vw, 100vw" className="h-auto w-full" />
      </Browser>
    );
  const V = visuals[p.visual];
  return (
    <div role="img" aria-label={`Illustrated interface of ${p.title}: ${p.features.slice(0, 4).join(", ")}`} className="relative">
      <V t={p.tone} />
    </div>
  );
}

type VP = { t: string };

const Crm = ({ t }: VP) => (
  <div className="relative">
    <Browser url="crm.channeliam.com/events">
      <div className="grid grid-cols-[110px_1fr] text-[10px]">
        <aside className="space-y-2 border-r border-line bg-bg p-3">
          <div className="mb-4 flex items-center gap-2"><span className="h-5 w-5 rounded-md" style={{ background: t }} /><Bar w="50%" /></div>
          {["Contacts", "Leads", "Events", "Registrations", "Payments", "Campaigns", "Team"].map((x, i) => (
            <div key={x} className={`rounded-md px-2 py-1.5 ${i === 2 ? "bg-white font-semibold text-ink shadow-sm" : "text-mute"}`}>{x}</div>
          ))}
        </aside>
        <div className="p-4">
          <div className="mb-3 flex items-center justify-between"><b className="text-[13px]">Summit 2026 · Attendees</b><span className="rounded-full px-2 py-0.5 text-white" style={{ background: t }}>+ Register</span></div>
          <div className="mb-3 grid grid-cols-3 gap-2">
            {["Registered", "Paid", "Checked-in"].map((k, i) => (
              <div key={k} className="rounded-lg bg-bg p-2"><p className="text-mute">{k}</p><div className="mt-2 h-1.5 rounded-full bg-ink/5"><div className="h-full rounded-full" style={{ width: `${90 - i * 22}%`, background: t }} /></div></div>
            ))}
          </div>
          {[0, 1, 2, 3, 4].map((r) => (
            <div key={r} className="flex items-center gap-3 border-b border-line py-2">
              <span className="h-5 w-5 rounded-full bg-soft" /><Bar w="22%" /><Bar w="18%" c="bg-ink/5" />
              <span className={`ml-auto rounded-full px-2 py-0.5 ${r % 3 ? "bg-soft text-ink" : "bg-ink text-white"}`}>{r % 3 ? "Paid" : "Checked-in"}</span>
            </div>
          ))}
        </div>
      </div>
    </Browser>
    <div className="absolute -bottom-8 -right-4 w-[150px] rotate-3 rounded-2xl bg-white p-3 shadow-soft ring-1 ring-line max-sm:hidden">
      <p className="text-[9px] font-semibold uppercase tracking-widest text-mute">Badge</p>
      <p className="mt-1 text-[13px] font-bold">Attendee</p>
      <div className="mt-2 grid aspect-square grid-cols-7 gap-[2px] rounded-md bg-bg p-1.5">
        {Array.from({ length: 49 }).map((_, i) => <span key={i} className={(i * 7 + (i >> 2)) % 3 ? "bg-ink" : "bg-transparent"} />)}
      </div>
    </div>
  </div>
);

const Studio = ({ t }: VP) => (
  <div className="relative overflow-hidden rounded-[20px] bg-[#1b1816] p-4 text-white shadow-soft">
    <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/50"><span>Likah · Preview Studio</span><span>Living room — v3</span></div>
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl" style={{ background: `linear-gradient(160deg, #3a322c, #1b1816)` }}>
      {/* stylised room in perspective */}
      <div className="absolute inset-x-0 bottom-0 h-[45%]" style={{ background: `linear-gradient(180deg, ${t}55, ${t}22)`, clipPath: "polygon(18% 0, 82% 0, 100% 100%, 0 100%)" }} />
      <div className="absolute left-[18%] right-[18%] top-[8%] h-[47%] bg-[#e9e1d6]/90" />
      <div className="absolute left-[24%] top-[16%] h-[24%] w-[20%] bg-[#c9d7e6]" />
      <div className="absolute bottom-[22%] left-[38%] h-[14%] w-[30%] rounded-t-xl" style={{ background: t }} />
      <div className="absolute bottom-[30%] right-[26%] h-[26%] w-[3%] rounded-full bg-[#2b2622]" />
      {Array.from({ length: 60 }).map((_, i) => (
        <span key={i} className="absolute h-1 w-1 rounded-full bg-white/50" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, opacity: ((i * 13) % 10) / 14 }} />
      ))}
      <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2 py-1 text-[9px] uppercase tracking-widest backdrop-blur">3D · Gaussian splat</span>
    </div>
    <div className="mt-3 grid grid-cols-4 gap-2">
      {["Original", "Analysis", "Redesign", "3D"].map((s, i) => (
        <div key={s} className={`rounded-lg p-2 text-[9px] uppercase tracking-widest ${i === 3 ? "text-[#1b1816]" : "bg-white/5 text-white/50"}`} style={i === 3 ? { background: t } : {}}>{s}</div>
      ))}
    </div>
  </div>
);

const Lms = ({ t }: VP) => (
  <div className="relative pb-10">
    <Laptop className="w-[88%]">
      <div className="grid h-full grid-cols-[1fr_1.2fr] text-[9px]">
        <div className="flex flex-col justify-center gap-2 p-5" style={{ background: `${t}22` }}>
          <span className="text-[8px] font-semibold uppercase tracking-widest" style={{ color: t }}>Batch · Carnatic Vocal</span>
          <b className="text-[15px] leading-tight">Learn music, one lesson at a time.</b>
          <Bar w="80%" /><Bar w="60%" />
          <span className="mt-2 w-fit rounded-full px-3 py-1 text-white" style={{ background: t }}>Enroll · Pay with Razorpay</span>
        </div>
        <div className="space-y-2 p-4">
          {["Lesson 1 · Foundations", "Lesson 2 · Swaras", "Lesson 3 · Practice", "Materials"].map((l, i) => (
            <div key={l} className="flex items-center gap-2 rounded-md bg-bg p-2"><span className="h-4 w-4 rounded" style={{ background: i < 2 ? t : "#e3e8ef" }} />{l}</div>
          ))}
        </div>
      </div>
    </Laptop>
    <Phone className="!absolute bottom-0 right-0 !w-[120px] rotate-[4deg]">
      <div className="space-y-2 p-3 text-[8px]">
        <b className="text-[10px]">Payment</b>
        <div className="rounded-lg p-2 text-white" style={{ background: t }}>₹ Course fee<br /><b className="text-[11px]">Confirmed ✓</b></div>
        <Bar w="70%" /><Bar w="50%" />
        <div className="rounded-lg bg-bg p-2">Enrollment synced</div>
      </div>
    </Phone>
  </div>
);

const Intel = ({ t }: VP) => (
  <div className="relative overflow-hidden rounded-[20px] bg-dark p-5 text-white shadow-soft">
    <div className="mb-4 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/45"><span>Audience Intelligence</span><span>Profile · @creator</span></div>
    <div className="grid grid-cols-3 gap-3">
      <div className="col-span-2 rounded-xl bg-white/5 p-4">
        <p className="text-[10px] text-white/50">Engagement themes</p>
        <svg viewBox="0 0 300 110" className="mt-2 w-full">
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M0 ${90 - k * 18} C 50 ${60 - k * 10}, 90 ${100 - k * 25}, 150 ${70 - k * 15} S 250 ${40 + k * 8}, 300 ${50 - k * 12}`} fill="none" stroke={k === 0 ? t : "rgba(255,255,255,.25)"} strokeWidth={k === 0 ? 2.5 : 1.2} />
          ))}
        </svg>
      </div>
      <div className="flex flex-col justify-between rounded-xl p-4" style={{ background: t }}>
        <p className="text-[10px] uppercase tracking-widest text-dark/70">AI summary</p>
        <div className="space-y-1.5"><Bar w="90%" c="bg-dark/30" /><Bar w="70%" c="bg-dark/30" /><Bar w="80%" c="bg-dark/30" /></div>
      </div>
      {["Interests", "Sentiment", "Segments"].map((s, i) => (
        <div key={s} className="rounded-xl bg-white/5 p-3">
          <p className="text-[10px] text-white/50">{s}</p>
          <div className="mt-3 flex h-12 items-end gap-1">{[5, 8, 4, 9, 6, 7].map((h, j) => <span key={j} className="flex-1 rounded-sm" style={{ height: `${h * 10}%`, background: j === i + 1 ? t : "rgba(255,255,255,.15)" }} />)}</div>
        </div>
      ))}
    </div>
  </div>
);

const Youtube = ({ t }: VP) => (
  <Browser url="comment-intelligence · analysis">
    <div className="grid grid-cols-[1.1fr_1fr] gap-3 p-4 text-[10px]">
      <div>
        <div className="relative aspect-video rounded-lg bg-ink"><span className="absolute left-1/2 top-1/2 h-0 w-0 -translate-x-1/2 -translate-y-1/2 border-y-[9px] border-l-[15px] border-y-transparent" style={{ borderLeftColor: t }} /></div>
        <div className="mt-3 space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-2 rounded-lg bg-bg p-2"><span className="h-5 w-5 shrink-0 rounded-full bg-ink/10" /><div className="flex-1 space-y-1"><Bar w="85%" /><Bar w="55%" c="bg-ink/5" /></div><span className="h-fit rounded-full px-1.5 text-white" style={{ background: i === 1 ? "#151A23" : t }}>{i === 1 ? "Q" : "+"}</span></div>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <div className="rounded-lg bg-bg p-3">
          <p className="text-mute">Conversation clusters</p>
          <div className="relative mt-2 h-24">
            {[[20, 30, 34], [60, 20, 24], [45, 65, 40], [80, 70, 18]].map(([x, y, s], i) => (
              <span key={i} className="absolute rounded-full" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, background: i === 2 ? t : `${t}55`, transform: "translate(-50%,-50%)" }} />
            ))}
          </div>
        </div>
        <div className="rounded-lg p-3 text-white" style={{ background: "#151A23" }}>
          <p className="text-white/50">Insight</p>
          <div className="mt-2 space-y-1.5"><Bar w="90%" c="bg-white/25" /><Bar w="65%" c="bg-white/25" /></div>
        </div>
      </div>
    </div>
  </Browser>
);

const Whatsapp = ({ t }: VP) => (
  <div className="relative grid grid-cols-[1fr_auto] items-end gap-4">
    <Browser url="wa-dashboard / campaigns / new">
      <div className="p-4 text-[10px]">
        <b className="text-[12px]">Funnel editor</b>
        <div className="mt-3 flex items-center gap-2">
          {["Audience", "Template", "Buttons", "Follow-up"].map((n, i) => (
            <div key={n} className="flex items-center gap-2">
              <div className={`rounded-lg px-2.5 py-2 ${i === 2 ? "text-white" : "bg-bg"}`} style={i === 2 ? { background: t } : {}}>{n}</div>
              {i < 3 && <span className="h-px w-3 bg-ink/20" />}
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {["Sent", "Read", "Clicked"].map((k, i) => (
            <div key={k} className="rounded-lg bg-bg p-2"><p className="text-mute">{k}</p><div className="mt-2 flex h-8 items-end gap-0.5">{[6, 8, 5, 9, 7].map((h, j) => <span key={j} className="flex-1 rounded-sm" style={{ height: `${h * (10 - i * 2)}%`, background: `${t}${i ? "77" : ""}` }} />)}</div></div>
          ))}
        </div>
      </div>
    </Browser>
    <Phone className="!w-[150px] max-sm:hidden">
      <div className="space-y-2 bg-[#efeae2] p-2 text-[8px]" style={{ minHeight: "100%" }}>
        <div className="w-[85%] rounded-lg bg-white p-2 shadow-sm">Hi! Your spot for the session is ready. Pick an option:</div>
        {["Confirm", "Reschedule", "Talk to us"].map((b) => <div key={b} className="w-[85%] rounded-lg bg-white py-1.5 text-center font-semibold" style={{ color: t }}>{b}</div>)}
        <div className="ml-auto w-fit rounded-lg p-2" style={{ background: "#d9fdd3" }}>Confirm ✓✓</div>
      </div>
    </Phone>
  </div>
);

const Tasks = ({ t }: VP) => (
  <Browser url="tasks / workspace · Operations">
    <div className="p-4 text-[10px]">
      <div className="mb-3 flex items-center gap-2">
        {["Super Admin", "Admin", "Member"].map((r, i) => <span key={r} className={`rounded-full px-2 py-0.5 ${i === 1 ? "text-white" : "bg-bg text-mute"}`} style={i === 1 ? { background: t } : {}}>{r}</span>)}
        <span className="ml-auto rounded-md bg-bg px-2 py-0.5 text-mute">Workspace ▾</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {["To do", "In progress", "Done"].map((c, ci) => (
          <div key={c} className="rounded-lg bg-bg p-2">
            <p className="mb-2 font-semibold">{c}</p>
            {Array.from({ length: 3 - (ci === 2 ? 1 : 0) }).map((_, i) => (
              <div key={i} className="mb-1.5 space-y-1 rounded-md bg-white p-2 shadow-sm"><Bar w="80%" /><Bar w="45%" c="bg-ink/5" />{ci === 1 && i === 0 && <span className="mt-1 block h-1 rounded-full" style={{ background: t, width: "60%" }} />}</div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        {["Daily report", "Meeting link", "Report a bug", "Geo check-in"].map((x) => <span key={x} className="rounded-md px-2 py-1 ring-1 ring-line">{x}</span>)}
      </div>
    </div>
  </Browser>
);

const Brand = ({ t }: VP) => (
  <div className="relative overflow-hidden rounded-[20px] bg-[#f4efea] p-6 shadow-soft">
    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-ink/50"><span>iamNisha</span><span>Journey · Work · Enquire</span></div>
    <div className="mt-6 grid grid-cols-[1.3fr_1fr] items-end gap-5">
      <div>
        <p className="font-display text-[clamp(26px,3.4vw,46px)] font-semibold leading-[0.95] tracking-tight">Stories,<br />told on<br /><span style={{ color: t }}>screen.</span></p>
        <div className="mt-4 flex gap-4 text-[10px] text-ink/60">{["Media", "Awards", "Journey"].map((x) => <span key={x}>{x}</span>)}</div>
      </div>
      <div className="relative aspect-[3/4] rounded-[14px]" style={{ background: `linear-gradient(170deg, ${t}, #3b2a33)` }}>
        <span className="absolute bottom-3 left-3 rounded-full bg-white/85 px-2 py-0.5 text-[9px] uppercase tracking-widest">Portrait</span>
      </div>
    </div>
    <div className="mt-5 flex gap-2">{[0, 1, 2, 3].map((i) => <span key={i} className="h-10 flex-1 rounded-lg bg-white/70" />)}</div>
  </div>
);

const Summit = ({ t }: VP) => (
  <div className="relative overflow-hidden rounded-[20px] p-6 text-white shadow-soft" style={{ background: `linear-gradient(135deg, #2a1220, ${t})` }}>
    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-white/60"><span>SHEPOWER</span><span>Editions · Masterclasses · Speakers</span></div>
    <p className="display mt-8 text-[clamp(40px,6vw,84px)] !leading-[0.85]">SHE<br />POWER</p>
    <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-white/70">Women&apos;s leadership summit</p>
    <div className="mt-6 flex gap-2">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="flex-1"><div className="aspect-[3/4] rounded-full bg-white/15 ring-1 ring-white/20" /><span className="mt-1.5 block h-1 rounded-full bg-white/30" /></div>
      ))}
    </div>
    <div className="absolute right-5 top-14 flex flex-col gap-1 text-right text-[10px] text-white/60">{["2026", "2025", "2024"].map((y, i) => <span key={y} className={i === 0 ? "text-white" : ""}>{y} edition</span>)}</div>
  </div>
);

const screens = [
  { h: "Discover teachers", body: (t: string) => <>{[0, 1, 2].map((i) => <div key={i} className="flex items-center gap-2 rounded-xl bg-bg p-2"><span className="h-6 w-6 rounded-full" style={{ background: i ? "#DCEAFF" : t }} /><div className="flex-1 space-y-1"><Bar w="70%" /><Bar w="40%" c="bg-ink/5" /></div></div>)}</> },
  { h: "Skill challenge", body: (t: string) => <><div className="rounded-xl p-3 text-white" style={{ background: t }}><p className="text-[8px] opacity-70">Week 3</p><b className="text-[11px]">Build a login UI</b></div><div className="h-2 rounded-full bg-bg"><div className="h-full w-2/3 rounded-full" style={{ background: t }} /></div><Bar w="80%" /><Bar w="60%" /></> },
  { h: "Chat", body: (t: string) => <><div className="w-4/5 rounded-xl bg-bg p-2"><Bar w="90%" /></div><div className="ml-auto w-3/5 rounded-xl p-2" style={{ background: t }}><Bar w="90%" c="bg-white/60" /></div><div className="w-2/3 rounded-xl bg-bg p-2"><Bar w="80%" /></div></> },
  { h: "Community events", body: () => <>{[0, 1].map((i) => <div key={i} className="rounded-xl bg-bg p-2"><div className="mb-2 aspect-[2/1] rounded-lg bg-soft" /><Bar w="70%" /></div>)}</> },
];

const Mobile = ({ t }: VP) => (
  <div className="flex items-end justify-center gap-4">
    {screens.slice(0, 3).map((s, i) => (
      <Phone key={s.h} className={`!w-[150px] sm:!w-[170px] ${i === 1 ? "-translate-y-6" : "max-sm:hidden"}`}>
        <div className="space-y-2 p-3 text-[9px]"><b className="text-[11px]">{s.h}</b>{s.body(t)}</div>
      </Phone>
    ))}
  </div>
);

export const mobileScreens = screens;

const visuals = { crm: Crm, studio: Studio, lms: Lms, intel: Intel, youtube: Youtube, whatsapp: Whatsapp, tasks: Tasks, brand: Brand, summit: Summit, mobile: Mobile };
