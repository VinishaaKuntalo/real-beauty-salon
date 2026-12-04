// Verified business details only. Do not invent history, staff bios, awards,
// prices or opening hours — fill those in once confirmed with the salon.

export const business = {
  name: "Real Beauty Hair Salon",
  tagline: "Your Hair. Your Texture. Your Kind of Beautiful.",
  supportingStatement:
    "Thoughtful cuts, beautiful colour and personalized care that bring out the best in your natural hair.",
  phone: "(416) 921-7325",
  phoneHref: "tel:+14169217325",
  smsHref: "sms:+14169217325",
  address: {
    line1: "75 Charles St E",
    line2: "Toronto, ON M4Y 1V2",
    building: "Paxton Place, downtown Toronto",
    full: "75 Charles St E, Toronto, ON M4Y 1V2, Canada",
  },
  googleMapsUrl: "https://maps.app.goo.gl/DxCo2n2sAuekG8P46",
  googleRating: 4.9,
  googleReviewCount: 24,
};

// Hours have not been confirmed with the salon. Do not display invented
// opening times — update `confirmed` and `days` once verified.
export const businessHours = {
  confirmed: false,
  days: [
    { label: "Monday", hours: "" },
    { label: "Tuesday", hours: "" },
    { label: "Wednesday", hours: "" },
    { label: "Thursday", hours: "" },
    { label: "Friday", hours: "" },
    { label: "Saturday", hours: "" },
    { label: "Sunday", hours: "" },
  ],
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Story", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export type ServiceCategory = {
  id: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
};

// Categories and listed services are drawn from the salon's publicly listed
// services. No prices or durations are implied — consultations determine those.
export const serviceCategories: ServiceCategory[] = [
  {
    id: "haircuts-styling",
    title: "Haircuts & Styling",
    description:
      "Precision cutting and styling tailored to your texture, face shape and the way you actually wear your hair day to day.",
    items: ["Women's haircuts", "Blowouts", "Curly haircuts", "Personalized styling"],
    image:
      "https://images.unsplash.com/photo-1629397685944-7073f5589754?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Stylist styling a client's hair at a salon chair",
  },
  {
    id: "hair-colour",
    title: "Hair Colour",
    description:
      "Colour work built around dimension and condition — from subtle depth to full transformation.",
    items: ["Hair colouring", "Balayage", "Highlights and colour services"],
    image:
      "https://images.unsplash.com/photo-1554519934-e32b1629d9ee?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Long balayage hair colour result, viewed from behind",
  },
  {
    id: "hair-treatments",
    title: "Hair Treatments",
    description:
      "Restorative and smoothing treatments to support the health and manageability of your hair.",
    items: ["Keratin treatments", "Permanent hair straightening", "Hair care treatments"],
    image:
      "https://images.unsplash.com/photo-1717160675489-7779f2c91999?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Hair treatment being applied at a salon wash basin",
  },
  {
    id: "hair-extensions",
    title: "Hair Extensions",
    description:
      "Seamless length and fullness, fitted and blended to match your natural hair.",
    items: ["Hair extensions", "Hair weaves", "Wig installation"],
    image:
      "https://images.unsplash.com/photo-1785456463151-623876d5b7af?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Hair extensions being fitted and blended by hand",
  },
];

// Review themes reflect feedback patterns supplied for this project. These are
// summarized themes, not verified direct quotations — do not present as quotes.
export const reviewThemes = [
  {
    title: "Curly hair, understood",
    description: "Clients repeatedly note a gentle, informed approach to thick and curly textures.",
  },
  {
    title: "Excellent cutting & colour",
    description: "Haircutting and colouring work is consistently highlighted as a strength.",
  },
  {
    title: "Personalized consultations",
    description: "Appointments are described as attentive, with real listening before any scissors come out.",
  },
  {
    title: "Friendly, attentive team",
    description: "The team is described as warm, welcoming and easy to talk to.",
  },
  {
    title: "Relaxed atmosphere",
    description: "Clients mention enjoying the conversation and feeling comfortable throughout their visit.",
  },
];

export const whyChooseUs = [
  {
    title: "Personalized consultations",
    description: "Every visit starts with understanding your hair and what you actually want from it.",
    image:
      "https://images.unsplash.com/photo-1707979577466-2d6109c68a45?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "Cutting & colour expertise",
    description: "Haircutting and colour work shaped by years of hands-on technique.",
    image:
      "https://images.unsplash.com/photo-1605980766335-d3a41c7332a1?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "Attention to natural texture",
    description: "Thick, fine, straight or curly — your starting texture shapes the approach.",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "Friendly, welcoming experience",
    description: "A relaxed studio where conversation flows and you're never rushed.",
    image:
      "https://images.unsplash.com/photo-1564141696939-9eb6e957ccfc?q=80&w=900&auto=format&fit=crop",
  },
];

export type GalleryCategory = "Haircuts" | "Balayage & Colour" | "Curly Hair" | "Blowouts" | "Styling";

export type GalleryImage = {
  category: GalleryCategory;
  image: string;
  alt: string;
};

// Placeholder photography only — swap for real salon photography once
// supplied. None of these represent actual client work completed in-salon.
export const galleryImages: GalleryImage[] = [
  {
    category: "Haircuts",
    image: "https://images.unsplash.com/photo-1658322558683-2524c9b62d04?q=80&w=1000&auto=format&fit=crop",
    alt: "Placeholder — finished bob haircut with highlights",
  },
  {
    category: "Balayage & Colour",
    image: "https://images.unsplash.com/photo-1554519934-e32b1629d9ee?q=80&w=1000&auto=format&fit=crop",
    alt: "Placeholder — balayage colour result, viewed from behind",
  },
  {
    category: "Curly Hair",
    image: "https://images.unsplash.com/photo-1616104130421-6eccff73df1d?q=80&w=1000&auto=format&fit=crop",
    alt: "Placeholder — naturally curly hair, defined texture",
  },
  {
    category: "Blowouts",
    image: "https://images.unsplash.com/photo-1512084747998-038941f49b84?q=80&w=1000&auto=format&fit=crop",
    alt: "Placeholder — finished blowout styling in motion",
  },
  {
    category: "Styling",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop",
    alt: "Placeholder — finished styling look",
  },
  {
    category: "Curly Hair",
    image: "https://images.unsplash.com/photo-1661818302487-467621dd1c19?q=80&w=1000&auto=format&fit=crop",
    alt: "Placeholder — curly hair, viewed from behind",
  },
  {
    category: "Haircuts",
    image: "https://images.unsplash.com/photo-1638064432604-8da1fc75de09?q=80&w=1000&auto=format&fit=crop",
    alt: "Placeholder — soft wavy layered haircut",
  },
  {
    category: "Balayage & Colour",
    image: "https://images.unsplash.com/photo-1605980766335-d3a41c7332a1?q=80&w=1000&auto=format&fit=crop",
    alt: "Placeholder — balayage colour application detail",
  },
  {
    category: "Styling",
    image: "https://images.unsplash.com/photo-1619218533116-f050e7d91d91?q=80&w=1000&auto=format&fit=crop",
    alt: "Placeholder — finished styling look, hair in motion",
  },
];
