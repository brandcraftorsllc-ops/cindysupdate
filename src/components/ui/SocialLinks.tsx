import { SOCIAL_LINKS } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Facebook, Instagram, LinkedIn } from "./Icons";

const ICONS = {
  Facebook,
  Instagram,
  LinkedIn,
} as const;

type Tone = "light" | "dark";

const TONE: Record<Tone, string> = {
  light:
    "border-white/30 text-white/90 hover:border-seaglass hover:text-seaglass",
  dark: "border-teal/20 bg-white text-teal hover:border-teal hover:bg-foam",
};

/** Icon row for Cindy's Facebook, Instagram, and LinkedIn profiles. */
export function SocialLinks({
  tone = "light",
  className,
}: {
  tone?: Tone;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {SOCIAL_LINKS.map(({ label, href }) => {
        const Icon = ICONS[label];
        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Cindy Baird on ${label}`}
            className={cn(
              "grid h-11 w-11 place-items-center rounded-full border transition-colors",
              TONE[tone],
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
