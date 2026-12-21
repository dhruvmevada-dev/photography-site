export const siteConfig = {
  name: "lenses.dhruvmevada.dev",
  tagline: "Chasing Light in Everyday Moments",
  photographer: "Dhruv Mevada",
  studioTitle: "lenses.dhruvmevada.dev — Personal Photography & Visual Journal",
  description:
    "A personal collection of spontaneous frames, quiet street corners, natural light, and the stories behind the moments that made me pause.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lenses.dhruvmevada.dev",
  email: "hello@yourdomain.com",
  location: "Wandering with a camera",
  availability: "Personal Visual Diary · Not for Hire",
  socials: [
    { label: "Instagram", href: "https://instagram.com", handle: "@drew.frames" },
    { label: "Unsplash", href: "https://unsplash.com", handle: "@drew" },
    { label: "Pinterest", href: "https://pinterest.com", handle: "drew" },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Frames", href: "/gallery" },
    { label: "Stories", href: "/stories" },
    { label: "About", href: "/about" },
  ],
  pillars: [
    {
      value: "Unplanned",
      label:
        "No staged sets or shot lists—just moments noticed while walking, commuting, or traveling.",
    },
    {
      value: "Light First",
      label:
        "Drawn to golden-hour shadows, rain reflections, and quiet corners that usually go unseen.",
    },
    {
      value: "With a Story",
      label:
        "Every photograph here carries a memory, a feeling, or a small note from the day it was clicked.",
    },
  ],
} as const;
