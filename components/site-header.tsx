import Image from "next/image";
import { site } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/15 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6 sm:px-8">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2.5 transition-opacity hover:opacity-90 sm:gap-3"
        >
          <Image
            src={site.logo}
            alt=""
            width={40}
            height={33}
            className="h-9 w-auto shrink-0 sm:h-10"
            priority
          />
          <span className="truncate font-heading text-base tracking-wide text-foreground sm:text-lg">
            <span className="hidden sm:inline">{site.name}</span>
            <span className="sm:hidden">{site.shortName}</span>
          </span>
        </a>
        <nav className="flex shrink-0 items-center gap-4 text-sm text-muted-foreground sm:gap-6">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
