import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.18em] transition-all duration-300 ease-out";

const variants: Record<Variant, string> = {
  primary: "bg-espresso text-ivory hover:bg-charcoal hover:-translate-y-0.5",
  secondary:
    "bg-transparent text-ivory border border-ivory/50 hover:border-ivory hover:bg-ivory/10",
  ghost:
    "bg-transparent text-espresso border border-espresso/30 hover:border-espresso hover:bg-espresso/5",
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
  ...rest
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}

export function Button({
  variant = "primary",
  children,
  className = "",
  ...rest
}: {
  variant?: Variant;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
