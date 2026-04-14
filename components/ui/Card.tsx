import type { ReactNode } from "react";

type CardVariant = "default" | "bot" | "artifact";

interface CardProps {
  variant?: CardVariant;
  title: string;
  href?: string;
  meta?: ReactNode;
  badge?: ReactNode;
  children?: ReactNode;
}

// One polymorphic Card. Same geometry across variants:
// - same radius, padding, border, shadow, hover state
// - variants only change internal slot layout
export function Card({
  variant = "default",
  title,
  href,
  meta,
  badge,
  children,
}: CardProps) {
  const base =
    "group flex h-full flex-col rounded-2xl border border-border/70 bg-background p-6 shadow-sm transition-all duration-200 hover:-translate-y-[1px] hover:border-foreground/20 hover:shadow-md dark:bg-muted/40";

  const content = (
    <>
      <header className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          {badge ? <div className="mb-2">{badge}</div> : null}
          <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
            {title}
          </h3>
        </div>
        {href ? (
          <span
            aria-hidden
            className="mt-1 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
          >
            →
          </span>
        ) : null}
      </header>

      <div className={`flex-1 text-sm leading-relaxed text-foreground/80 ${variant === "bot" ? "space-y-3" : ""}`}>
        {children}
      </div>

      {meta ? (
        <footer className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border/60 pt-3 text-xs text-muted-foreground">
          {meta}
        </footer>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
        className={base}
      >
        {content}
      </a>
    );
  }
  return <article className={base}>{content}</article>;
}
