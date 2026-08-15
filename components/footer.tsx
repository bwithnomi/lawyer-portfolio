import Image from "next/image";
import { site } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-gold/15 px-6 py-8 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src={site.logo}
            alt=""
            width={32}
            height={26}
            className="h-8 w-auto opacity-90"
          />
          <p className="font-heading text-base text-foreground/80">{site.name}</p>
        </div>
        <p>
          © {year} · {site.location}
        </p>
      </div>
    </footer>
  );
}
