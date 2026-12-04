import { MapPin } from "lucide-react";
import { Container } from "../ui/Container";
import { ButtonLink } from "../ui/Button";
import { business } from "../../data/business";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-charcoal">
      <img
        src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2200&auto=format&fit=crop"
        alt="Placeholder — editorial hair photography, salon interior"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/20 to-transparent" />

      <Container className="relative z-10 pt-24">
        <div className="flex max-w-2xl flex-col gap-7">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-gold-light">
            <MapPin size={14} strokeWidth={2} />
            Downtown Toronto
          </span>

          <h1 className="font-display text-5xl leading-[1.05] text-ivory md:text-7xl">
            Beautiful Hair Starts With Understanding.
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-champagne md:text-lg">
            From expertly shaped cuts to beautiful colour and naturally defined
            curls, discover hair care designed around you.
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-5">
            <ButtonLink href={business.phoneHref} variant="primary" className="!bg-gold !text-espresso hover:!bg-gold-light">
              Book an Appointment
            </ButtonLink>
            <a href="#services" className="link-underline text-sm font-medium uppercase tracking-[0.15em] text-ivory">
              Explore Services
            </a>
          </div>
        </div>
      </Container>

      <div className="absolute bottom-10 left-1/2 hidden h-10 w-px -translate-x-1/2 bg-ivory/40 md:block" />
    </section>
  );
}
