import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

export function CurlyHair() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-ivory md:py-32">
      <Container className="grid items-center gap-14 md:grid-cols-2">
        <div className="order-2 flex flex-col gap-6 md:order-1">
          <SectionHeading
            eyebrow="Signature Approach"
            title="Your Natural Texture Deserves to Shine."
            light
          />
          <p className="max-w-md text-base leading-relaxed text-champagne md:text-lg">
            Every curl has its own character. Our approach begins with
            understanding your natural texture, its movement and what works
            best for you.
          </p>
          <p className="max-w-md text-sm leading-relaxed text-champagne/70">
            Clients consistently highlight a gentle, informed hand with thick
            and curly hair — handled with patience rather than forced into a
            single technique.
          </p>
        </div>

        <div className="order-1 grid grid-cols-2 gap-4 md:order-2">
          <img
            src="https://images.unsplash.com/photo-1616104130421-6eccff73df1d?q=80&w=900&auto=format&fit=crop"
            alt="Placeholder — naturally curly hair, editorial detail"
            className="col-span-2 h-64 w-full object-cover md:h-72"
          />
          <img
            src="https://images.unsplash.com/photo-1665923148259-3340e61d3ff2?q=80&w=700&auto=format&fit=crop"
            alt="Placeholder — defined curl pattern, viewed from behind"
            className="h-48 w-full object-cover"
          />
          <img
            src="https://images.unsplash.com/photo-1661818302487-467621dd1c19?q=80&w=700&auto=format&fit=crop"
            alt="Placeholder — dark curly hair, viewed from behind"
            className="h-48 w-full object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
