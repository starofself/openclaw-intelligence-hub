import { operations } from "@/lib/content";
import { Card } from "@/components/ui/Card";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function OperationsSection() {
  return (
    <section className="mx-auto max-w-content px-6 py-20 sm:px-8 sm:py-24">
      <SectionHeading
        id="ops"
        eyebrow="Operations"
        title="OpenClaw 운영 사례"
        description="워크플로우, 핸드오프, 메모리, 아카이브 — 운영하면서 배운 것을 카드로 남긴다."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {operations.items.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            href={item.source_link}
            badge={<CategoryBadge category="ops" />}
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
    </section>
  );
}
