import { artifacts } from "@/lib/content";
import { Card } from "@/components/ui/Card";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ArtifactsSection() {
  return (
    <section className="bg-muted/30">
      <div className="mx-auto max-w-content px-6 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          id="artifacts"
          eyebrow="Artifacts"
          title="주요 산출물"
          description="보고서, 브리핑, 연구보고 — 다시 꺼내 보게 되는 결과물."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {artifacts.items.map((a) => (
            <Card
              key={a.id}
              variant="artifact"
              title={a.title}
              href={a.link}
              badge={<CategoryBadge category="artifact" label={a.type} />}
              meta={
                <>
                  <span>{a.bot}</span>
                  <span>·</span>
                  <span>{a.date}</span>
                </>
              }
            >
              <p>{a.short_summary}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
