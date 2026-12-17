import type { Metadata } from "next";
import { AskAboutHome } from "@/components/page/AskAboutHome";
import { NeighborhoodCards } from "@/components/page/NeighborhoodCards";
import { PageHero } from "@/components/page/PageHero";
import { SoldHomes } from "@/components/sections/SoldHomes";
import { HomeSweetHomeCta } from "@/components/sections/Testimonials";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Check } from "@/components/ui/Icons";
import { AnimatedHeading, Reveal } from "@/components/ui/Motion";
import { NEIGHBORHOODS } from "@/data/neighborhoods";
import { IMAGES } from "@/lib/content";

const description =
  "Buy a home in the Golden Isles with Cindy Baird, REALTOR® — homes matched to your lifestyle, neighborhood insight across St. Simons, Sea Island, Jekyll Island, Brunswick, Darien and St. Marys, and first-time buyer support.";

export const metadata: Metadata = {
  title: "Buy a Home",
  description,
  alternates: { canonical: "/buy" },
  openGraph: { title: "Buy a Home in the Golden Isles | Cindy Baird", description, url: "/buy" },
};

const HELP = [
  {
    title: "Homes matched to your lifestyle",
    text: "Before we look at a single listing, I'll learn how you want to live — beach walks, golf, quiet marsh views or a short bike ride to the village — then find the homes that fit.",
  },
  {
    title: "Neighborhood insight",
    text: "St. Simons has been my home since 2000. I'll help you understand the feel of each corner of the Golden Isles, from island streets to small-town waterfront.",
  },
  {
    title: "Veterans' program help",
    text: "I grew up in a military family. If you're a veteran, I'll help you understand the programs available to you as you buy.",
  },
  {
    title: "First-time buyer support",
    text: "Buying your first home? I'll walk you through every step, answer every question and make the process feel calm.",
  },
];

const STEPS = [
  { title: "Let's talk", text: "Tell me what you're dreaming of — the lifestyle, the area, the budget and the timing." },
  { title: "Explore", text: "We'll tour neighborhoods and homes, and I'll help you see what each one could become." },
  { title: "Make an offer", text: "I'll tell you honestly what I see and help you put together a strong offer." },
  { title: "Keys in hand", text: "I'll stay with you through inspections, paperwork and closing day." },
];

export default function BuyPage() {
  return (
    <>
      <PageHero
        eyebrow="Buying"
        title={[{ t: "From first look to " }, { t: "keys in hand.", italic: true }]}
        intro={
          <p>
            Whether it&apos;s your first home, a place to downsize or a luxury home, I&apos;ll learn how you
            want to live, then find the home and neighborhood that fit — honestly, and never pushy.
          </p>
        }
        image={IMAGES.beachFamilySunset}
        imageAlt="A family walking hand in hand along the beach at sunset"
      >
        <AskAboutHome area="Anywhere in the Golden Isles" label="Start Buying" mode="Buy" className="" />
        <ArrowButton href="/contact" variant="light">
          Talk to Cindy
        </ArrowButton>
      </PageHero>

      <section aria-label="How I help buyers" className="sec bg-salt">
        <div className="shell">
          <p className="eyebrow text-teal">How I help buyers</p>
          <AnimatedHeading
            as="h2"
            className="mt-4 max-w-[640px] font-heading text-[clamp(1.95rem,4vw,3rem)] leading-[1.1] text-teal"
            parts={[{ t: "Finding home, " }, { t: "the thoughtful way.", italic: true }]}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {HELP.map((h, i) => (
              <Reveal key={h.title} delay={(i % 2) * 0.08} className="h-full">
                <article className="card h-full p-6 sm:p-7">
                  <h3 className="flex items-start gap-3 font-heading text-[1.45rem] leading-snug text-teal">
                    <Check className="mt-1.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    {h.title}
                  </h3>
                  <p className="mt-3 text-[1rem] leading-relaxed text-ink">{h.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="The buying process" className="sec bg-foam">
        <div className="shell">
          <p className="eyebrow text-teal">The process</p>
          <AnimatedHeading
            as="h2"
            className="mt-4 max-w-[640px] font-heading text-[clamp(1.95rem,4vw,3rem)] leading-[1.1] text-teal"
            parts={[{ t: "Four simple steps " }, { t: "to your new home.", italic: true }]}
          />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <article className="card h-full p-6 sm:p-7">
                    <p className="font-heading text-[2.2rem] leading-none text-teal/40">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-3 font-heading text-[1.4rem] leading-snug text-teal">{s.title}</h3>
                    <p className="mt-2 text-[1rem] leading-relaxed text-ink">{s.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Where to buy" className="sec bg-salt">
        <div className="shell">
          <p className="eyebrow text-teal">Where to buy</p>
          <AnimatedHeading
            as="h2"
            className="mt-4 mb-10 max-w-[640px] font-heading text-[clamp(1.95rem,4vw,3rem)] leading-[1.1] text-teal"
            parts={[{ t: "Every corner of the Golden Isles " }, { t: "feels different.", italic: true }]}
          />
          <NeighborhoodCards items={NEIGHBORHOODS} />
        </div>
      </section>

      <SoldHomes />

      <section aria-label="Get in touch" className="sec bg-foam">
        <div className="shell">
          <HomeSweetHomeCta />
        </div>
      </section>
    </>
  );
}
