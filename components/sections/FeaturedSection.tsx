import { featured } from "@/lib/content";
import { Card } from "@/components/ui/Card";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedSection() {
  return (
    <section className="mx-auto max-w-content px-6 py-20 sm:px-8 sm:py-24">
      <SectionHeading
        id="featured"
        eyebrow="Today's Key"
        title="오늘의 핵심"
        description="오늘 꼭 읽어야 할 핵심 카드. 왜 중요한지까지 3초 안에 스캔할 수 있게 정리했다."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.items.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            href={item.source_link}
            badge={<CategoryBadge category={item.category} />}
            meta={
              <>
                {item.date ? <span>{item.date}</span> : null}
                {item.source_link ? <span>출처 링크</span> : null}
              </>
            }
          >
            <p className="text-foreground/80">{item.summary}</p>
            {item.why_it_matters ? (
              <p className="mt-3 rounded-lg border border-border/60 bg-muted/40 p-3 text-xs leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Why it matters — </span>
                {item.why_it_matters}
              </p>
            ) : null}
          </Card>
        ))}
      </div>
    </section>
  );
}
