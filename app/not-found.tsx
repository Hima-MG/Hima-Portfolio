import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="container-x flex min-h-[80svh] flex-col justify-center">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-[clamp(56px,10vw,160px)]">Lost in the system.</h1>
      <Link href="/" className="mt-10 w-fit border-b border-ink/30 pb-1 font-alt text-sm font-semibold uppercase tracking-[0.14em]">Back home →</Link>
    </main>
  );
}
