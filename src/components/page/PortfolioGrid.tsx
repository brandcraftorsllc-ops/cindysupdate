import Link from "next/link";
import type { Property } from "@/data/properties.generated";
import { propertyHref, toListing } from "@/lib/properties";
import { ListingCard } from "../ui/ListingCard";
import { Reveal } from "../ui/Motion";

/** Simple grid of portfolio properties; each card opens its detail page. */
export function PortfolioGrid({ properties }: { properties: Property[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((p, i) => (
        <li key={p.slug}>
          <Reveal delay={(i % 3) * 0.05} className="h-full">
            <Link
              href={propertyHref(p)}
              aria-label={`${p.title}, ${p.area} — sold for ${p.price}`}
              className="block h-full rounded-[28px] transition-transform duration-500 hover:-translate-y-1.5 focus-visible:outline-offset-4"
            >
              <ListingCard listing={toListing(p)} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
