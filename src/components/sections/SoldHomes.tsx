import { PROPERTIES_BY_DATE, toListing } from "@/lib/properties";
import { ArrowButton } from "../ui/ArrowButton";
import { ListingCarousel } from "./ListingCarousel";

/** Closed sales from Cindy's portfolio (photos from cindybairdrealtor.com/properties). */
export function SoldHomes() {
  const listings = PROPERTIES_BY_DATE.map(toListing);

  return (
    <ListingCarousel
      id="sold"
      eyebrow="Sold"
      heading={[{ t: "From cottages to " }, { t: "island estates.", italic: true }]}
      intro="Every sale gets the same care, whatever the price."
      listings={listings}
      className="bg-salt"
      cta={
        <ArrowButton href="/properties" variant="primary">
          See Full Portfolio
        </ArrowButton>
      }
      footnote="A selection of closed sales. No representation is made about which brokerage represented which party in any transaction."
    />
  );
}
