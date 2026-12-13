import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-24 sm:px-8 lg:px-10">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B9BCB]">
        404
      </p>
      <h1 className="mt-4 text-4xl font-medium tracking-[-0.03em] text-[#F2F2F0] sm:text-5xl">
        Page not found.
      </h1>
      <div className="mt-10 flex flex-wrap gap-6">
        <Link href="/" className="luxury-link font-mono text-xs uppercase tracking-[0.14em]">
          Return Home →
        </Link>
        <Link
          href="/work"
          className="luxury-link font-mono text-xs uppercase tracking-[0.14em] text-[#9095A1]"
        >
          Selected Work →
        </Link>
      </div>
    </section>
  );
}
