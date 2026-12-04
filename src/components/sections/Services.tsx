import { ArrowUpRight } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { serviceCategories } from "../../data/business";

export function Services() {
  return (
    <section id="services" className="bg-ivory py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Services Shaped Around You"
          description="Every category below reflects what the salon is known for. A short consultation always comes first, so pricing and timing can be set to match what you actually need."
        />

        <div className="mt-16 grid gap-px bg-espresso/10 md:grid-cols-2">
          {serviceCategories.map((service, i) => (
            <div key={service.id} className="group relative flex flex-col bg-ivory p-8 md:p-10">
              <div className="relative mb-8 h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute left-0 top-0 bg-espresso px-3 py-1.5 font-display text-sm text-ivory">
                  0{i + 1}
                </span>
              </div>

              <h3 className="font-display text-3xl text-espresso">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-espresso/70">{service.description}</p>

              <ul className="mt-5 flex flex-col gap-2 border-t border-espresso/10 pt-5">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-espresso/80">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium uppercase tracking-[0.12em] text-espresso link-underline"
              >
                Enquire
                <ArrowUpRight size={15} strokeWidth={2} />
              </a>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-2xl text-sm italic leading-relaxed text-espresso/60">
          A brief consultation helps determine the right service, technique and
          pricing for your hair — every booking starts there.
        </p>
      </Container>
    </section>
  );
}
