import type { ReactNode } from "react";

type FeatureCardProps = {
  icon: ReactNode;
  label: string;
  title: string;
  description: string;
  children: ReactNode;
};

export default function FeatureCard({
  icon,
  label,
  title,
  description,
  children,
}: FeatureCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-surface p-6 lg:p-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-md border border-primary bg-primary/10 text-primary">
          {icon}
        </div>

        <span className="text-xs font-medium text-muted-foreground">
          {label}
        </span>
      </div>

      <h3 className="mt-7 font-serif text-xl font-bold sm:text-2xl">{title}</h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>

      <div className="my-6 h-px bg-border-subtle" />

      <ul className="space-y-3 text-sm leading-relaxed">{children}</ul>
    </article>
  );
}
