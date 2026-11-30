import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  onClick?: () => void;
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const styles = {
    primary:
      "border-primary bg-primary text-primary-foreground hover:bg-primary-hover",
    secondary: "border-primary bg-primary/10 text-primary hover:bg-primary/20",
    outline: "border-white/30 text-foreground hover:bg-white/10",
  };

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-3 rounded-md border px-5 py-3 text-xs 
      font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
