const NAV_ITEMS: Array<{ href: string; label: string }> = [
  { href: "#featured", label: "오늘의 핵심" },
  { href: "#ai", label: "AI / OpenClaw" },
  { href: "#ops", label: "운영 사례" },
  { href: "#market", label: "Market" },
  { href: "#bots", label: "봇별 일일보고" },
  { href: "#artifacts", label: "산출물" },
  { href: "#design", label: "디자인 로그" },
];

export function TopNav() {
  return (
    <nav className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-content items-center gap-6 px-6 py-4 sm:px-8">
        <a
          href="#top"
          className="shrink-0 text-sm font-semibold tracking-tight text-foreground"
        >
          OpenClaw<span className="text-muted-foreground"> / hub</span>
        </a>
        <ul className="no-scrollbar -mx-1 flex flex-1 items-center gap-1 overflow-x-auto text-xs sm:text-sm">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
