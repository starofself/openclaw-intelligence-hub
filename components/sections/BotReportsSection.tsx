import { botReports } from "@/lib/content";
import { Card } from "@/components/ui/Card";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BotReportsSection() {
  return (
    <section className="mx-auto max-w-content px-6 py-20 sm:px-8 sm:py-24">
      <SectionHeading
        id="bots"
        eyebrow="Bot Reports"
        title="봇별 일일보고"
        description="마스터클로 · 데이터클로 · 인사이트클로의 오늘자 요약. 변화 / 핵심 / 다음 행동을 한 카드에 모은다."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {botReports.items.map((r) => (
          <Card
            key={r.id}
            variant="bot"
            title={`${r.bot} · ${r.date}`}
            href={r.report_link}
            badge={<CategoryBadge category="bot" label={r.bot} />}
            meta={
              <>
                <span>일일보고</span>
                {r.report_link ? <span>전체 리포트</span> : null}
              </>
            }
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                핵심 변화
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/85">
                {r.key_change}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Key Takeaway
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/85">
                {r.key_takeaway}
              </p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/40 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Next Action
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground">
                {r.next_action}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
