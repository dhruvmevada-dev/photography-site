export const siteConfig = {
  name: "LUMINA",
  tagline: "Turning Moments Into Memories",
  photographer: "Avery Lin",
  studioTitle: "Avery Lin Studio — Fine Art & Editorial Photography",
  description:
    "Editorial, portrait, travel, and architectural photography crafted with natural light, timeless color, and authentic storytelling.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://photo.yourdomain.com",
  email: "hello@yourdomain.com",
  location: "Kyoto & San Francisco",
  availability: "Booking 2026–2027 Commissions",
  socials: [
    { label: "Instagram", href: "https://instagram.com", handle: "@averylin.lens" },
    { label: "Behance", href: "https://behance.net", handle: "averylin" },
    { label: "Pinterest", href: "https://pinterest.com", handle: "averylin" },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Gallery", href: "/gallery" },
    { label: "Stories", href: "/stories" },
    { label: "About", href: "/about" },
  ],
  stats: [
    {
      value: "1,000+",
      label: "Editorial frames, intimate weddings & commercial campaigns delivered.",
    },
    {
      value: "15+",
      label: "Cities & international destinations documented on digital and 35mm film.",
    },
    {
      value: "500+",
      label: "Couples, creative directors, architects & independent brands served.",
    },
  ],
} as const;
