import { Button } from "@/components/ui/button";
import { Reveal, RevealRule } from "@/components/reveal";
import { site } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.28em] text-gold">
            Contact
          </p>
          <h2 className="font-heading text-3xl tracking-tight text-foreground sm:text-4xl">
            Speak with the clinic
          </h2>
          <RevealRule className="mt-6" />
          <p className="mt-8 max-w-lg text-muted-foreground">
            Reach out by phone or email to discuss your matter. Consultations
            available across Rawalpindi and Islamabad.
          </p>

          <dl className="mt-10 space-y-5 text-base">
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Phone
              </dt>
              <dd className="mt-1">
                <a
                  href={site.phoneHref}
                  className="text-foreground transition-colors hover:text-gold"
                >
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href={site.emailHref}
                  className="text-foreground transition-colors hover:text-gold"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Location
              </dt>
              <dd className="mt-1 text-foreground">{site.location}</dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="h-11 rounded-sm bg-gold px-6 text-primary-foreground transition-colors hover:bg-gold-muted"
              render={<a href={site.phoneHref} />}
            >
              Call now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 rounded-sm border-gold/40 bg-transparent px-6 transition-colors hover:border-gold hover:bg-gold/10 hover:text-foreground"
              render={<a href={site.enquireHref} />}
            >
              Send enquiry
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
