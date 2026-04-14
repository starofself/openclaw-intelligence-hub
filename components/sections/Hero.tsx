import { home, latestUpdate } from "@/lib/content";

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

export function Hero() {
  return (
    <section className="relative border-b border-border/60 bg-background">
      <div className="mx-auto max-w-content px-6 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
        <div className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          <span>LAST UPDATED · {formatDate(latestUpdate)}</span>
        </div>

        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          {home.site_title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {home.tagline}
        </p>

        <div className="mt-10 max-w-3xl rounded-2xl border border-border/70 bg-muted/40 p-6 sm:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            오늘의 핵심 주제
          </p>
          <p className="mt-2 text-base font-medium leading-relaxed text-foreground sm:text-lg">
            {home.today_key_topic}
          </p>
        </div>
      </div>
    </section>
  );
}
