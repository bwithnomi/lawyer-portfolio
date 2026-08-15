import { Reveal, RevealRule } from "@/components/reveal";
import { site } from "@/lib/content";

export function PracticeAreas() {
  return (
    <section id="practice" className="scroll-mt-20 px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.28em] text-gold">
            Practice areas
          </p>
          <h2 className="max-w-xl font-heading text-3xl tracking-tight text-foreground sm:text-4xl">
            {site.practiceIntro}
          </h2>
          <RevealRule className="mt-6" />
        </Reveal>

        <div className="mt-14 grid gap-12 sm:grid-cols-3 sm:gap-0">
          {site.practiceAreas.map((area) => (
            <Reveal
              key={area.title}
              className="sm:border-l sm:border-gold/20 sm:px-8 sm:first:border-l-0 sm:first:pl-0 sm:last:pr-0"
            >
              <h3 className="font-heading text-2xl text-foreground">
                {area.title}
              </h3>
              <div className="mt-3 h-px w-10 bg-gold/60" aria-hidden />
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {area.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
