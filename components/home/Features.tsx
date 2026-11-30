import { Shield, LockKeyhole, Check, Server } from "lucide-react";

import Container from "@/components/ui/Container";
import FeatureCard from "./FeatureCard";

export default function Features() {
  return (
    <section className="relative isolate overflow-hidden bg-background py-16 sm:py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-25"
        style={{
          backgroundImage: `linear-gradient(
      140deg,
      transparent 145px,
      #B0B0B0 145px,
      #B0B0B0 260px,
      transparent 260px,
      transparent 295px,
      #B0B0B0 295px,
      #B0B0B0 410px,
      transparent 410px
    )`,
        }}
      />

      <Container>
        <div className="mb-12 lg:mb-16">
          <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            LOREM IPSUM DOLOR
          </p>

          <h2 className="max-w-5xl font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit
          </h2>

          <p className="mt-5 max-w-4xl text-base leading-relaxed text-subtle-foreground">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam et
            sodales erat. Sed varius nisi sit amet pharetra dapibus. Cras a
            quam.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <FeatureCard
            icon={<Shield className="size-6" aria-hidden="true" />}
            label="LOREM IPSUM"
            title="Lorem Ipsum Dolor"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam et sodales erat."
          >
            <li className="flex items-start gap-3">
              <Check
                className="mt-1 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              Lorem ipsum dolor sit amet
            </li>

            <li className="flex items-start gap-3">
              <Check
                className="mt-1 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              Consectetur adipiscing elit
            </li>

            <li className="flex items-start gap-3">
              <Check
                className="mt-1 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              Etiam et sodales erat
            </li>
          </FeatureCard>

          <FeatureCard
            icon={<LockKeyhole className="size-6" aria-hidden="true" />}
            label="LOREM IPSUM"
            title="Lorem Ipsum Dolor"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam et sodales erat."
          >
            <li className="flex items-start gap-3">
              <Check
                className="mt-1 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              Lorem ipsum dolor sit amet
            </li>

            <li className="flex items-start gap-3">
              <Check
                className="mt-1 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              Consectetur adipiscing elit
            </li>

            <li className="flex items-start gap-3">
              <Check
                className="mt-1 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              Etiam et sodales erat
            </li>
          </FeatureCard>

          <FeatureCard
            icon={<Server className="size-6" aria-hidden="true" />}
            label="LOREM IPSUM"
            title="Lorem Ipsum Dolor"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam et sodales erat."
          >
            <li className="flex items-start gap-3">
              <Check
                className="mt-1 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              Lorem ipsum dolor sit amet
            </li>

            <li className="flex items-start gap-3">
              <Check
                className="mt-1 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              Consectetur adipiscing elit
            </li>

            <li className="flex items-start gap-3">
              <Check
                className="mt-1 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              Etiam et sodales erat
            </li>
          </FeatureCard>
        </div>
      </Container>
    </section>
  );
}
