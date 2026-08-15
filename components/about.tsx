import Image from "next/image";
import { Reveal, RevealRule } from "@/components/reveal";
import { site } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.28em] text-gold">
            About the clinic
          </p>
          <h2 className="max-w-2xl font-heading text-3xl tracking-tight text-foreground sm:text-4xl">
            {site.aboutHeading}
          </h2>
          <RevealRule className="mt-6" />
        </Reveal>

        <div className="mt-12 grid items-start gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-14">
          <Reveal>
            <figure className="relative mx-auto w-full max-w-sm md:mx-0">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-[280px] sm:max-w-[320px] md:mx-0">
                <Image
                  src={site.principalPhoto}
                  alt={`${site.principal}, ${site.principalRole}`}
                  fill
                  sizes="(max-width: 768px) 80vw, 320px"
                  className="object-contain object-bottom"
                  priority={false}
                />
              </div>
              <figcaption className="mt-5 border-t border-gold/25 pt-4">
                <p className="font-heading text-2xl text-foreground">
                  {site.principal}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.22em] text-gold">
                  {site.principalRole}
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {site.bio}
            </p>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-foreground/85 sm:text-base">
              {site.approach}
            </p>
            <p className="mt-8 text-sm tracking-wide text-gold/80">
              {site.location}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
