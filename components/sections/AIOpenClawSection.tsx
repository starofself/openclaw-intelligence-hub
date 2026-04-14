import { aiOpenClaw } from "@/lib/content";
import { Card } from "@/components/ui/Card";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AIOpenClawSection() {
  return (
    <section className="bg-muted/30">
      <div className="mx-auto max-w-content px-6 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          id="ai"
          eyebrow="AI · OpenClaw"
          title="AI / OpenClaw"
          description="모델, 에이전트, 운영 전략 — OpenClaw가 오늘 주목한 AI 소식."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {aiOpenClaw.items.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              href={item.source_link}
              badge={<CategoryBadge category="ai" />}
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
