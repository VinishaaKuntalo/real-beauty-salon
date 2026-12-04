import { MapPin, Phone } from "lucide-react";
import { Container } from "../ui/Container";
import { InstagramIcon, FacebookIcon } from "../ui/SocialIcons";
import { business, navLinks } from "../../data/business";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-champagne">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <h3 className="font-display text-2xl text-ivory">{business.name}</h3>
          <p className="max-w-xs text-sm leading-relaxed text-champagne/80">
            {business.tagline}
          </p>
          <div className="mt-2 flex gap-4">
            {/* Social links are placeholders — update with the salon's real profiles. */}
            <a
              href="#"
              aria-label="Instagram (placeholder link)"
              className="flex h-9 w-9 items-center justify-center border border-champagne/25 text-champagne/80 transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon size={16} />
            </a>
            <a
              href="#"
              aria-label="Facebook (placeholder link)"
              className="flex h-9 w-9 items-center justify-center border border-champagne/25 text-champagne/80 transition-colors hover:border-gold hover:text-gold"
            >
              <FacebookIcon size={16} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Explore</h4>
          <ul className="flex flex-col gap-2.5 text-sm text-champagne/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link-underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Visit</h4>
          <a
            href={business.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-2.5 text-sm text-champagne/80 hover:text-ivory"
          >
            <MapPin size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" />
            <span>
              {business.address.line1}
              <br />
              {business.address.line2}
            </span>
          </a>
          <a
            href={business.phoneHref}
            className="flex items-center gap-2.5 text-sm text-champagne/80 hover:text-ivory"
          >
            <Phone size={16} strokeWidth={1.75} />
            {business.phone}
          </a>
        </div>
      </Container>

      <div className="border-t border-champagne/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-champagne/60 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {business.name}. All rights reserved.
          </p>
          <p>Designed for a boutique Toronto hair studio.</p>
        </Container>
      </div>
    </footer>
  );
}
