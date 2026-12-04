import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Container } from "../ui/Container";
import { ButtonLink } from "../ui/Button";
import { business, navLinks } from "../../data/business";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-ivory/95 shadow-[0_1px_0_0_rgba(52,40,32,0.08)] backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <Container>
        <nav className="flex h-20 items-center justify-between md:h-24">
          <a
            href="#home"
            className="shrink-0 whitespace-nowrap font-display text-lg tracking-wide md:text-2xl"
            style={{ color: scrolled || open ? "#342820" : "#F7F4EF" }}
          >
            {business.name}
          </a>

          <ul
            className={`hidden items-center gap-6 text-[0.75rem] font-medium uppercase tracking-[0.08em] xl:flex ${
              scrolled ? "text-espresso" : "text-ivory"
            }`}
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link-underline whitespace-nowrap">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden shrink-0 xl:block">
            <ButtonLink href={business.phoneHref} variant="primary" className="!px-5 !py-3 !text-[0.7rem]">
              Book an Appointment
            </ButtonLink>
          </div>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className={`xl:hidden ${scrolled || open ? "text-espresso" : "text-ivory"}`}
          >
            {open ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
          </button>
        </nav>
      </Container>

      {open && (
        <div className="border-t border-espresso/10 bg-ivory xl:hidden">
          <Container className="flex flex-col gap-6 py-8">
            <ul className="flex flex-col gap-5 text-base font-medium uppercase tracking-[0.12em] text-espresso">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={business.phoneHref} className="flex items-center gap-2 text-espresso">
              <Phone size={16} strokeWidth={1.75} />
              {business.phone}
            </a>
            <ButtonLink href={business.phoneHref} variant="ghost" className="w-full">
              Book an Appointment
            </ButtonLink>
          </Container>
        </div>
      )}
    </header>
  );
}
