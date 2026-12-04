import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { ButtonLink } from "../ui/Button";
import { BookingForm } from "./BookingForm";
import { business, businessHours } from "../../data/business";

export function LocationContact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    business.address.full
  )}&output=embed`;

  return (
    <section id="contact" className="bg-champagne/40 py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Visit & Book"
          title="Location & Contact"
          description="Find us at Paxton Place in downtown Toronto. Call to book directly, or send an enquiry below."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-8">
            <div className="h-72 w-full overflow-hidden border border-espresso/10 md:h-80">
              <iframe
                title="Real Beauty Hair Salon location"
                src={mapSrc}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-col gap-5 bg-ivory p-7">
              <div className="flex items-start gap-3">
                <MapPin size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm font-medium text-espresso">{business.address.building}</p>
                  <p className="text-sm text-espresso/70">
                    {business.address.line1}, {business.address.line2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-gold" />
                <a href={business.phoneHref} className="text-sm text-espresso/80 hover:text-espresso">
                  {business.phone}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-gold" />
                <div className="text-sm text-espresso/70">
                  {businessHours.confirmed ? (
                    <ul className="flex flex-col gap-1">
                      {businessHours.days.map((d) => (
                        <li key={d.label}>
                          {d.label}: {d.hours}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>
                      Hours haven't been confirmed yet for this page — please
                      call {business.phone} to check current hours.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <ButtonLink href={business.phoneHref} variant="ghost">
                  <Phone size={15} strokeWidth={2} />
                  Call to Book
                </ButtonLink>
                <ButtonLink href={business.googleMapsUrl} variant="ghost">
                  <Navigation size={15} strokeWidth={2} />
                  Get Directions
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="bg-ivory p-8 md:p-10">
            <h3 className="font-display text-2xl text-espresso">Send an Enquiry</h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso/60">
              Tell us a little about what you're looking for and we'll follow up
              to confirm availability.
            </p>
            <div className="mt-7">
              <BookingForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
