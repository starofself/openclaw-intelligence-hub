import { designLog } from "@/lib/content";
import { Card } from "@/components/ui/Card";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DesignLogSection() {
  return (
    <section className="mx-auto max-w-content px-6 py-20 sm:px-8 sm:py-24">
      <SectionHeading
        id="design"
        eyebrow="Design Log"
        title="디자인 레퍼런스"
        description="참고한 사이트와 거기서 배운 점, 그리고 이 허브에 적용할 포인트."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {designLog.items.map((d) => (
          <Card
            key={d.id}
            title={d.name}
            href={d.url}
            badge={<CategoryBadge category="design" />}
            meta={<span>{new URL(d.url).hostname}</span>}
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                배운 점
              </p>
              <p className="mt-1 leading-relaxed text-foreground/85">{d.lessons}</p>
            </div>
            <div className="mt-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                적용 예정
              </p>
              <p className="mt-1 leading-relaxed text-foreground/85">{d.apply_points}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
