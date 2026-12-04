import { useState } from "react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { PlaceholderBadge } from "../ui/PlaceholderBadge";
import { galleryImages, type GalleryCategory } from "../../data/business";

const categories: Array<"All" | GalleryCategory> = [
  "All",
  "Haircuts",
  "Balayage & Colour",
  "Curly Hair",
  "Blowouts",
  "Styling",
];

export function Gallery() {
  const [active, setActive] = useState<"All" | GalleryCategory>("All");

  const filtered =
    active === "All" ? galleryImages : galleryImages.filter((img) => img.category === active);

  return (
    <section id="gallery" className="bg-ivory py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="A Look at the Work"
          description="Placeholder imagery shown below until real salon photography is supplied — none of these represent completed client work."
        />

        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                active === cat
                  ? "bg-espresso text-ivory"
                  : "border border-espresso/20 text-espresso/70 hover:border-espresso/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {filtered.map((img, i) => (
            <div key={`${img.alt}-${i}`} className="group relative aspect-[4/5] overflow-hidden">
              <PlaceholderBadge />
              <img
                src={img.image}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 bg-ivory/90 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-espresso">
                {img.category}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
