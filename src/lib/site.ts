export const site = {
  name: "Menuk Cranes",
  tagline: "Japanese Engineering. Sri Lankan Expertise.",
  description:
    "Menuk Cranes imports used Kato, Tadano and Kobelco cranes from Japan for buyers in Sri Lanka. Browse cranes in stock and enquire on WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://menukcranes.com",
  since: 2003,
  phoneDisplay: "+94 76 753 6526",
  phoneHref: "tel:+94767536526",
  whatsappNumber: "94767536526",
  email: "menukmotors@gmail.com",
  address: {
    street: "No 58/1, Makola North",
    city: "Makola",
    postalCode: "11640",
    country: "Sri Lanka",
    full: "No 58/1, Makola North 11640, Sri Lanka",
  },
  mapQuery: "Menuk Cranes, No 58/1, Makola North 11640, Sri Lanka",
  facebook: "https://www.facebook.com/menuk.cranes",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-5WGNM5QQ",
} as const;

export const mainNav = [
  { href: "/cranes", label: "Cranes for Sale" },
  { href: "/spare-parts", label: "Spare Parts" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
