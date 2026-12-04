import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="bg-ivory py-24 md:py-32">
      <Container className="grid items-center gap-14 md:grid-cols-2">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1707979577466-2d6109c68a45?q=80&w=1100&auto=format&fit=crop"
            alt="Placeholder — salon consultation moment"
            className="h-[28rem] w-full object-cover"
          />
          <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 border border-gold/60 md:block" />
        </div>

        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Our Story" title="More Than a Hair Appointment." />
          <p className="max-w-lg text-base leading-relaxed text-espresso/75 md:text-lg">
            Real Beauty Hair Salon is built around a simple idea: hair care
            that's personal. Every visit begins with a real conversation about
            your hair — its texture, its history and what you want from it —
            before any cut, colour or treatment begins.
          </p>
          <p className="max-w-lg text-sm leading-relaxed text-espresso/60">
            Set inside Paxton Place in downtown Toronto, the studio aims for a
            relaxed, welcoming atmosphere where clients feel comfortable
            enough to settle in and enjoy the time.
          </p>
        </div>
      </Container>
    </section>
  );
}
