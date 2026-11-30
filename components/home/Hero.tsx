import { ArrowUpRight, LockKeyhole, Shield } from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <Container className="py-16 sm:py-20 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-3">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary">
            <LockKeyhole className="size-4" aria-hidden="true" />
            LOREM IPSUM DOLOR SIT AMET
          </div>

          <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Lorem ipsum dolor sit amet, consectetur adipisci
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-subtle-foreground lg:text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam et
            sodales erat. Sed varius nisi sit amet pharetra dapibus. Cras a quam
            gravida, feugiat diam ut, molestie orci. Vivamus consequat auctor
            porta.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/contact">
              LOREM IPSUM DOLOR
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Button>

            <Button href="/features" variant="outline">
              LOREM IPSUM DOLOR
              <Shield className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <aside className="lg:col-span-2">
          <div className="rounded-lg border border-white/15 bg-surface p-6 shadow-xl sm:p-8">
            <h2 className="text-xs font-bold uppercase tracking-wide text-primary">
              LOREM IPSUM DOLOR SIT AMET
            </h2>

            <div className="my-5 h-px bg-white/20" />

            <p className="text-sm leading-relaxed text-foreground/80">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam et
              sodales erat. Sed varius nisi sit amet pharetra dapibus. Cras a
              quam gravida, feugiat diam ut, molestie orci.
            </p>

            <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-primary">
              <span className="size-1.5 rounded-full bg-primary" />
              LOREM IPSUM DOLOR SIT AMET
            </p>
          </div>
        </aside>
      </div>
    </Container>
  );
}
