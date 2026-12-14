import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-24 sm:px-8 lg:px-10">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B9BCB]">
        404
      </p>
      <h1 className="mt-4 text-4xl font-medium tracking-[-0.03em] text-[#F2F2F0] sm:text-5xl">
        Page not found.
      </h1>
      <div className="mt-10 flex flex-wrap gap-4">
        <Button href="/" variant="primary" size="md" icon="→">
          Return Home
        </Button>
        <Button href="/work" variant="secondary" size="md" icon="→">
          Selected Work
        </Button>
      </div>
    </section>
  );
}
