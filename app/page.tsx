import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { PracticeAreas } from "@/components/practice-areas";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="relative flex-1">
        <Hero />
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </div>
        <About />
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </div>
        <PracticeAreas />
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
