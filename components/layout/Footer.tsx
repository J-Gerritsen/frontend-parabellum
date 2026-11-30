import Link from "next/link";
import { Shield } from "lucide-react";

import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface-dark">
      <Container className="pb-8 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-md border border-primary text-primary">
                <Shield className="size-5" aria-hidden="true" />
              </div>

              <span className="font-serif text-xl font-bold">Lorem ipsum</span>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-subtle-foreground">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam et
              sodales erat. Sed varius nisi sit amet pharetra dapibus. Cras a
              quam gravida, feugiat diam ut, molestie orci. Vivamus consequat
              auctor porta.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3"
          >
            <div>
              <h2 className="mb-6 text-xs font-bold uppercase tracking-wide text-primary">
                LOREM IPSUM
              </h2>

              <ul className="space-y-4 text-sm text-subtle-foreground">
                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-foreground"
                  >
                    Lorem Ipsum
                  </Link>
                </li>

                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-foreground"
                  >
                    Lorem Ipsum Dolor
                  </Link>
                </li>

                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-foreground"
                  >
                    Lorem Ipsum
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-xs font-bold uppercase tracking-wide text-primary">
                LOREM IPSUM
              </h2>

              <ul className="space-y-4 text-sm text-subtle-foreground">
                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-foreground"
                  >
                    Lorem Ipsum
                  </Link>
                </li>

                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-foreground"
                  >
                    Lorem Ipsum Dolor
                  </Link>
                </li>

                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-foreground"
                  >
                    Lorem Ipsum
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-xs font-bold uppercase tracking-wide text-primary">
                LOREM IPSUM
              </h2>

              <ul className="space-y-4 text-sm text-subtle-foreground">
                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-foreground"
                  >
                    Lorem Ipsum
                  </Link>
                </li>

                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-foreground"
                  >
                    Lorem Ipsum Dolor
                  </Link>
                </li>

                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-foreground"
                  >
                    Lorem Ipsum
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 border-t border-border-subtle pt-8 lg:mt-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-subtle-foreground">
              © 2026 Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>

            <nav
              aria-label="Legal navigation"
              className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-subtle-foreground"
            >
              <Link
                href="/"
                className="transition-colors hover:text-foreground"
              >
                Lorem Ipsum
              </Link>

              <Link
                href="/"
                className="transition-colors hover:text-foreground"
              >
                Lorem ipsum dolor sit amet
              </Link>
            </nav>
          </div>
        </div>
      </Container>
    </footer>
  );
}
