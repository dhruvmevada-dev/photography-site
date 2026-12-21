import type { MediaSource } from "@/lib/media";

export type PhotoCategory =
  | "Editorial"
  | "Portraits"
  | "Weddings"
  | "Landscapes"
  | "Architecture";

export interface PhotoItem extends MediaSource {
  id: string;
  slug: string;
  title: string;
  category: PhotoCategory;
  location: string;
  year: string;
  aspect: "portrait" | "landscape" | "square";
  featured?: boolean;
  camera: string;
  lens: string;
  settings: string;
  caption: string;
}

export const PHOTO_CATEGORIES: ("All" | PhotoCategory)[] = [
  "All",
  "Editorial",
  "Portraits",
  "Weddings",
  "Landscapes",
  "Architecture",
];

export const photos: PhotoItem[] = [
  {
    id: "ph-01",
    slug: "golden-hour-silhouette",
    title: "Golden Hour Silhouette",
    category: "Editorial",
    location: "Kyoto, Japan",
    year: "2026",
    aspect: "portrait",
    featured: true,
    camera: "Leica Q3",
    lens: "Summilux 28mm f/1.7",
    settings: "f/2.0 · 1/1000s · ISO 100",
    caption:
      "Warm late-afternoon light filtering through cedar eaves during an autumn editorial walk.",
    r2Key: "editorial/golden-hour-silhouette.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-02",
    slug: "emerald-ridge-mist",
    title: "Emerald Ridge & Morning Mist",
    category: "Landscapes",
    location: "Dolomites, Italy",
    year: "2026",
    aspect: "landscape",
    featured: true,
    camera: "Sony A7RV",
    lens: "24-70mm f/2.8 GM II",
    settings: "f/8.0 · 1/250s · ISO 160",
    caption:
      "First light breaking over jagged limestone peaks as low valley clouds drift past the ridge.",
    r2Key: "landscapes/emerald-ridge-mist.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "ph-03",
    slug: "quiet-atelier-portrait",
    title: "Quiet Atelier Portrait",
    category: "Portraits",
    location: "Paris, France",
    year: "2026",
    aspect: "portrait",
    featured: true,
    camera: "Hasselblad X2D 100C",
    lens: "XCD 55mm f/2.5V",
    settings: "f/2.8 · 1/320s · ISO 64",
    caption:
      "Natural north-facing window light in a Montmartre studio, captured with minimal direction.",
    r2Key: "portraits/quiet-atelier-portrait.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-04",
    slug: "vows-under-the-oaks",
    title: "Vows Under the Oaks",
    category: "Weddings",
    location: "Big Sur, California",
    year: "2025",
    aspect: "portrait",
    featured: true,
    camera: "Canon EOS R5",
    lens: "RF 50mm f/1.2L",
    settings: "f/1.8 · 1/640s · ISO 200",
    caption:
      "An unscripted moment between ceremony and dinner as coastal fog rolled up the canyon.",
    r2Key: "weddings/vows-under-the-oaks.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-05",
    slug: "brutalist-sunlight",
    title: "Brutalist Sunlight Study",
    category: "Architecture",
    location: "Zurich, Switzerland",
    year: "2026",
    aspect: "square",
    featured: true,
    camera: "Fujifilm GFX 100 II",
    lens: "GF 32-64mm f/4",
    settings: "f/11 · 1/125s · ISO 100",
    caption:
      "Geometric shadow play across raw concrete colonnades at solar noon.",
    r2Key: "architecture/brutalist-sunlight.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-06",
    slug: "film-grain-reflection",
    title: "Analog Street Reflection",
    category: "Editorial",
    location: "Tokyo, Japan",
    year: "2025",
    aspect: "portrait",
    camera: "Contax G2",
    lens: "Planar 45mm f/2",
    settings: "Portra 400 · f/2.8 · 1/500s",
    caption:
      "Rain-slicked pavement and neon reflections in Shinjuku after midnight.",
    r2Key: "editorial/film-grain-reflection.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-07",
    slug: "nordic-coastline-dusk",
    title: "Nordic Coastline at Dusk",
    category: "Landscapes",
    location: "Lofoten, Norway",
    year: "2025",
    aspect: "landscape",
    camera: "Sony A7RV",
    lens: "16-35mm f/2.8 GM",
    settings: "f/9.0 · 1/4s · ISO 100",
    caption:
      "Arctic twilight lingering over granite fjords and glassy tidal pools.",
    r2Key: "landscapes/nordic-coastline-dusk.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "ph-08",
    slug: "monochrome-profile",
    title: "Monochrome Profile",
    category: "Portraits",
    location: "Milan, Italy",
    year: "2026",
    aspect: "portrait",
    camera: "Leica M11 Monochrom",
    lens: "APO-Summicron 50mm f/2",
    settings: "f/2.0 · 1/500s · ISO 125",
    caption:
      "Sculptural directional light emphasizing texture, poise, and quiet confidence.",
    r2Key: "portraits/monochrome-profile.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-09",
    slug: "courtyard-ceremony",
    title: "Courtyard Garden Toast",
    category: "Weddings",
    location: "Provence, France",
    year: "2025",
    aspect: "landscape",
    camera: "Canon EOS R5",
    lens: "RF 35mm f/1.4L",
    settings: "f/2.2 · 1/800s · ISO 160",
    caption:
      "Long linen tables beneath olive trees as evening lanterns flickered to life.",
    r2Key: "weddings/courtyard-ceremony.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "ph-10",
    slug: "glass-pavilion-atrium",
    title: "Glass Pavilion Atrium",
    category: "Architecture",
    location: "Copenhagen, Denmark",
    year: "2026",
    aspect: "portrait",
    camera: "Fujifilm GFX 100 II",
    lens: "GF 23mm f/4",
    settings: "f/8.0 · 1/160s · ISO 80",
    caption:
      "Minimalist Nordic timber and glass framing an indoor botanical courtyard.",
    r2Key: "architecture/glass-pavilion-atrium.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-11",
    slug: "desert-dunes-amber",
    title: "Amber Dunes at First Light",
    category: "Landscapes",
    location: "Sossusvlei, Namibia",
    year: "2025",
    aspect: "portrait",
    camera: "Sony A7RV",
    lens: "70-200mm f/2.8 GM II",
    settings: "f/8.0 · 1/500s · ISO 100",
    caption:
      "Crisp wind-carved ridgelines dividing shadow and sunlit ochre sand.",
    r2Key: "landscapes/desert-dunes-amber.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-12",
    slug: "studio-prism-study",
    title: "Chromatic Prism Study",
    category: "Editorial",
    location: "London, UK",
    year: "2026",
    aspect: "square",
    camera: "Hasselblad X2D 100C",
    lens: "XCD 90mm f/2.5V",
    settings: "f/2.8 · 1/200s · ISO 64",
    caption:
      "Optical glass refraction used in-camera for a contemporary fashion capsule.",
    r2Key: "editorial/studio-prism-study.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1508186225823-0963cf9ab0de?auto=format&fit=crop&w=1200&q=85",
  },
];

export const serviceShowcase = [
  {
    title: "Editorial & Commercial",
    category: "Editorial" as PhotoCategory,
    description: "Lookbooks, brand campaigns, and visual direction.",
    photo: photos[0],
  },
  {
    title: "Portrait Sessions",
    category: "Portraits" as PhotoCategory,
    description: "Intimate studio and natural-light portraiture.",
    photo: photos[2],
  },
  {
    title: "Weddings & Events",
    category: "Weddings" as PhotoCategory,
    description: "Documentary storytelling for modern celebrations.",
    photo: photos[3],
  },
  {
    title: "Landscapes & Spaces",
    category: "Landscapes" as PhotoCategory,
    description: "Fine-art prints, travel essays, and architecture.",
    photo: photos[1],
  },
];
