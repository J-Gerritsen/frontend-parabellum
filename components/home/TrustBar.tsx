import { Shield } from "lucide-react";

import Container from "@/components/ui/Container";

export default function TrustBar() {
  return (
    <section
      aria-label="Trust and security highlights"
      className="border-y border-border-subtle bg-surface"
    >
      <Container className="py-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-wide text-subtle-foreground">
            LOREM IPSUM DOLOR SIT AMET
          </p>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-4 text-xs font-semibold text-subtle-foreground lg:justify-end">
            <li className="flex items-center gap-2">
              <Shield
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              LOREM IPSUM DOLOR
            </li>

            <li className="flex items-center gap-2">
              <Shield
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              LOREM IPSUM
            </li>

            <li className="flex items-center gap-2">
              <Shield
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              LOREM IPSUM
            </li>

            <li className="flex items-center gap-2">
              <Shield
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              LOREM IPSUM DOLOR SIT
            </li>

            <li className="flex items-center gap-2">
              <Shield
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              LOREM IPSUM
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
