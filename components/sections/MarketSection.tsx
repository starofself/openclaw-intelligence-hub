import { market } from "@/lib/content";
import { Card } from "@/components/ui/Card";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MarketSection() {
  return (
    <section className="bg-muted/30">
      <div className="mx-auto max-w-content px-6 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          id="market"
          eyebrow="Market"
          title="시장 · 매크로 브리핑"
          description="주식, 기업, 매크로 — 오늘 가장 먼저 확인할 장면들."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {market.items.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              href={item.source_link}
              badge={<CategoryBadge category="market" />}
              meta={item.date ? <span>{item.date}</span> : null}
            >
              <p>{item.summary}</p>
              {item.why_it_matters ? (
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Why it matters — </span>
                  {item.why_it_matters}
                </p>
              ) : null}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
