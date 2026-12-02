"use client";

import { useState } from "react";
import Link from "next/link";
import { Shield, LockKeyhole, Menu, X } from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 bg-background">
      <Container>
        <div className="flex min-h-20 items-center justify-between gap-6 border-b border-border-subtle lg:min-h-24">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3"
            onClick={() => setMenuOpen(false)}
          >
            <div className="flex size-10 items-center justify-center rounded-md border border-primary text-primary">
              <Shield className="size-5" aria-hidden="true" />
            </div>

            <div>
              <p className="font-serif text-base font-bold leading-tight sm:text-lg">
                LOREM IPSUM
              </p>

              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-subtle-foreground">
                LOREM IPSUM DOLOR SIT AMET
              </p>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 text-sm font-medium text-foreground/90 xl:flex"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>

            <Link href="/" className="transition-colors hover:text-primary">
              Lorem Ipsum
            </Link>

            <Link href="/" className="transition-colors hover:text-primary">
              Lorem Ipsum
            </Link>

            <Link href="/" className="transition-colors hover:text-primary">
              Lorem Ipsum
            </Link>

            <Link href="/" className="transition-colors hover:text-primary">
              Lorem Ipsum
            </Link>
          </nav>

          <div className="hidden shrink-0 xl:block">
            <Button href="/" variant="secondary">
              LOREM IPSUM DOLOR
              <LockKeyhole className="size-4" aria-hidden="true" />
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex size-11 shrink-0 items-center justify-center rounded-md border border-border transition-colors hover:bg-white/10 xl:hidden"
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile navigation */}
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`${menuOpen ? "flex" : "hidden"} flex-col gap-5 border-b border-border-subtle py-6 text-sm font-medium xl:hidden`}
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-primary"
          >
            Home
          </Link>

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-primary"
          >
            Lorem Ipsum
          </Link>

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-primary"
          >
            Lorem Ipsum
          </Link>

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-primary"
          >
            Lorem Ipsum
          </Link>

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-primary"
          >
            Lorem Ipsum
          </Link>

          <Button
            href="/"
            variant="secondary"
            className="mt-1 w-full"
            onClick={() => setMenuOpen(false)}
          >
            LOREM IPSUM DOLOR
            <LockKeyhole className="size-4" aria-hidden="true" />
          </Button>
        </nav>
      </Container>
    </header>
  );
}
