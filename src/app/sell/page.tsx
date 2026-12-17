import type { Metadata } from "next";
import { AskAboutHome } from "@/components/page/AskAboutHome";
import { PageHero } from "@/components/page/PageHero";
import { DesignEye } from "@/components/sections/design-eye/DesignEye";
import { SoldHomes } from "@/components/sections/SoldHomes";
import { HomeSweetHomeCta } from "@/components/sections/Testimonials";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Check } from "@/components/ui/Icons";
import { AnimatedHeading, Reveal } from "@/components/ui/Motion";
import { IMAGES } from "@/lib/content";

const description =
  "Sell your Golden Isles home with Cindy Baird, REALTOR® — pricing that fits the market, design-minded advice before you list, marketing that shows off the lifestyle, and downsizing support.";

export const metadata: Metadata = {
  title: "Sell Your Home",
  description,
  alternates: { canonical: "/sell" },
  openGraph: { title: "Sell Your Home in the Golden Isles | Cindy Baird", description, url: "/sell" },
};

const HELP = [
  {
    title: "Pricing that fits the market",
    text: "I'll prepare a Comparative Market Analysis of similar homes that have recently sold nearby, so your price reflects your home and today's market.",
  },
  {
    title: "Design advice before listing",
    text: "I've renovated every home I've lived in. I'll help you see which simple changes will show your home at its very best before it goes on the market.",
  },
  {
    title: "Marketing that shows the lifestyle",
    text: "With a background in marketing, I'll present your home the way buyers will live in it — the beach, the oaks, the sunsets and the community.",
  },
  {
    title: "Downsizing support",
    text: "Moving to something smaller is a big chapter. I'll help you plan the timing and make the move feel calm, not overwhelming.",
  },
];

const STEPS = [
  { title: "Let's talk", text: "Tell me about your home, your goals and your timing." },
  { title: "Price it right", text: "I'll value your home against recent nearby sales and current market conditions." },
  { title: "Prepare & market", text: "Design-minded advice to get it ready, then marketing that shows it at its best." },
  { title: "Offers to closing", text: "I'll help you weigh every offer honestly and stay with you through closing day." },
];

export default function SellPage() {
  return (
    <>
      <PageHero
        eyebrow="Selling"
        title={[{ t: "Show your home " }, { t: "at its best.", italic: true }]}
        intro={
          <p>
            Design-minded advice before you list, and marketing that shows off the lifestyle. I&apos;ll tell you everything
            you need to know to get a good outcome — honestly, and never pushy. Your goals come first.
          </p>
        }
        image={IMAGES.coastalLivingRoom}
        imageAlt="A bright coastal living room with teal accents and an open kitchen"
      >
        <AskAboutHome area="Anywhere in the Golden Isles" label="Start Selling" mode="Sell" className="" />
        <ArrowButton href="/home-valuation" variant="light">
          What&apos;s My Home Worth?
        </ArrowButton>
      </PageHero>

      <section aria-label="How I help sellers" className="sec bg-salt">
        <div className="shell">
          <p className="eyebrow text-teal">How I help sellers</p>
          <AnimatedHeading
            as="h2"
            className="mt-4 max-w-[640px] font-heading text-[clamp(1.95rem,4vw,3rem)] leading-[1.1] text-teal"
            parts={[{ t: "Selling, " }, { t: "the thoughtful way.", italic: true }]}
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

      <section aria-label="The selling process" className="sec bg-foam">
        <div className="shell">
          <p className="eyebrow text-teal">The process</p>
          <AnimatedHeading
            as="h2"
            className="mt-4 max-w-[640px] font-heading text-[clamp(1.95rem,4vw,3rem)] leading-[1.1] text-teal"
            parts={[{ t: "Four simple steps " }, { t: "to sold.", italic: true }]}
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

      {/* Cindy's design story with the before/after kitchen slider. */}
      <DesignEye />

      <SoldHomes />

      <section aria-label="Get in touch" className="sec bg-foam">
        <div className="shell">
          <HomeSweetHomeCta />
        </div>
      </section>
    </>
  );
}
