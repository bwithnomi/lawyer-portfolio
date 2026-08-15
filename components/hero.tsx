import { Button } from "@/components/ui/button";
import { site } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grain" aria-hidden />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full max-w-2xl opacity-30 sm:opacity-40"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[linear-gradient(105deg,transparent_35%,color-mix(in_srgb,var(--gold)_8%,transparent)_55%,transparent_75%)]" />
        <svg
          className="absolute right-[-10%] top-1/2 h-[70%] w-auto -translate-y-1/2 text-gold/25"
          viewBox="0 0 200 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 20 L100 280 M60 60 L140 60 M70 100 L130 100 M50 280 L150 280"
            stroke="currentColor"
            strokeWidth="0.75"
          />
          <circle cx="100" cy="160" r="48" stroke="currentColor" strokeWidth="0.6" />
          <path
            d="M100 112 L100 208 M76 160 L124 160"
            stroke="currentColor"
            strokeWidth="0.6"
          />
        </svg>
      </div>

      <div className="relative mx-auto w-full max-w-5xl">
        <p className="animate-fade-up mb-4 text-xs font-medium uppercase tracking-[0.28em] text-gold">
          {site.title}
        </p>
        <h1 className="animate-fade-up max-w-4xl font-heading text-4xl leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl">
          {site.name}
        </h1>
        <p className="animate-fade-up-delay mt-6 max-w-2xl font-heading text-xl text-gold/90 sm:text-3xl">
          {site.headline}
        </p>
        <p className="animate-fade-up-delay mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
          {site.tagline}
        </p>
        <div className="animate-fade-up-delay-2 mt-10 flex flex-wrap gap-3">
          <Button
            size="lg"
            className="h-11 rounded-sm bg-gold px-6 text-primary-foreground transition-colors hover:bg-gold-muted"
            render={<a href={site.phoneHref} />}
          >
            Call
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-11 rounded-sm border-gold/40 bg-transparent px-6 text-foreground transition-colors hover:border-gold hover:bg-gold/10 hover:text-foreground"
            render={<a href={site.emailHref} />}
          >
            Email
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="h-11 rounded-sm px-6 text-gold transition-colors hover:bg-gold/10 hover:text-gold"
            render={<a href={site.enquireHref} />}
          >
            Enquire
          </Button>
        </div>
      </div>
    </section>
  );
}
