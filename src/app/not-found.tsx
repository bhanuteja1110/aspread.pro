import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
      <div className="max-w-xl space-y-6 rounded-2xl border border-[#313131] bg-[#181818] p-6 sm:p-8">
        <p className="caption-3 font-mono text-[#8B9BCB]">404</p>
        <h1 className="heading-2 text-[#F2F2F0]">Page not found</h1>
        <p className="body-3 text-[#B0B0B0]">
          The page you requested could not be found. Return home to explore
          packages, view completed work, or start a project inquiry.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button
            href="/"
            variant="primary"
            size="md"
            icon={<ArrowLeft size={16} weight="bold" />}
          >
            Return Home
          </Button>
          <Button
            href="/work"
            variant="secondary"
            size="md"
            icon={<ArrowRight size={16} />}
          >
            View Work
          </Button>
          <Button href="/contact" variant="ghost" size="md">
            Contact ASpread
          </Button>
        </div>
      </div>
    </section>
  );
}
