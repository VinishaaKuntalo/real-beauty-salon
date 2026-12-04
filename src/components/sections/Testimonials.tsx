import { Star, ArrowUpRight } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { business, reviewThemes } from "../../data/business";

export function Testimonials() {
  return (
    <section id="reviews" className="bg-espresso py-24 text-ivory md:py-32">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Reviews" title="What Clients Notice" light />

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <span className="font-display text-2xl">{business.googleRating.toFixed(1)}</span>
            </div>
            <a
              href={business.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-1 text-sm text-champagne"
            >
              Based on {business.googleReviewCount} Google reviews
              <ArrowUpRight size={14} strokeWidth={2} />
            </a>
          </div>
        </div>

        <div className="mt-16 grid gap-px bg-champagne/15 sm:grid-cols-2 lg:grid-cols-3">
          {reviewThemes.map((theme) => (
            <div key={theme.title} className="flex flex-col gap-3 bg-espresso p-8">
              <span className="h-px w-10 bg-gold" />
              <h3 className="font-display text-xl">{theme.title}</h3>
              <p className="text-sm leading-relaxed text-champagne/80">{theme.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-xs leading-relaxed text-champagne/50">
          Themes above summarize patterns across client feedback. Read full,
          verified reviews directly on Google Maps using the link above.
        </p>
      </Container>
    </section>
  );
}
