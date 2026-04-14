import { TopNav } from "@/components/sections/TopNav";
import { Hero } from "@/components/sections/Hero";
import { FeaturedSection } from "@/components/sections/FeaturedSection";
import { AIOpenClawSection } from "@/components/sections/AIOpenClawSection";
import { OperationsSection } from "@/components/sections/OperationsSection";
import { MarketSection } from "@/components/sections/MarketSection";
import { BotReportsSection } from "@/components/sections/BotReportsSection";
import { ArtifactsSection } from "@/components/sections/ArtifactsSection";
import { DesignLogSection } from "@/components/sections/DesignLogSection";
import { home, latestUpdate } from "@/lib/content";

export default function Home() {
  return (
    <main id="top">
      <TopNav />
      <Hero />
      <FeaturedSection />
      <AIOpenClawSection />
      <OperationsSection />
      <MarketSection />
      <BotReportsSection />
      <ArtifactsSection />
      <DesignLogSection />

      <footer className="border-t border-border/60 bg-background">
        <div className="mx-auto flex max-w-content flex-col gap-2 px-6 py-10 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {home.site_title}
          </p>
          <p>
            데이터는 <code className="font-mono text-[11px]">/content/*.json</code>에서 직접 읽습니다 · 최근 업데이트 {latestUpdate}
          </p>
        </div>
      </footer>
    </main>
  );
}
