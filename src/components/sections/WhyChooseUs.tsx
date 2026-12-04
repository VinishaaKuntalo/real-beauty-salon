import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { whyChooseUs } from "../../data/business";

export function WhyChooseUs() {
  return (
    <section className="bg-champagne/40 py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why Real Beauty"
          title="More Than a Technique."
          description="A premium salon experience is built from small things done consistently well."
        />

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => (
            <div key={item.title} className="group flex flex-col gap-5">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={`Placeholder — ${item.title.toLowerCase()}`}
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                    i % 2 === 1 ? "translate-y-4" : ""
                  }`}
                />
              </div>
              <div>
                <h3 className="font-display text-xl text-espresso">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-espresso/70">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
