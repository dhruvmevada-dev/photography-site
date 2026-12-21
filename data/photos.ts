import type { MediaSource } from "@/lib/media";

export type PhotoCategory =
  | "Street"
  | "Nature"
  | "Portraits"
  | "Architecture"
  | "Everyday";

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
  "Street",
  "Nature",
  "Portraits",
  "Architecture",
  "Everyday",
];

export const photos: PhotoItem[] = [
  {
    id: "ph-01",
    slug: "late-afternoon-silhouette",
    title: "Late Afternoon Silhouette",
    category: "Everyday",
    location: "Kyoto",
    year: "2026",
    aspect: "portrait",
    featured: true,
    camera: "Fujifilm X100VI",
    lens: "23mm f/2",
    settings: "f/2.8 · 1/1000s · ISO 160",
    caption:
      "Stopped mid-walk when the late sun hit the side of the alley. I only had about four seconds before the shadow moved.",
    r2Key: "everyday/late-afternoon-silhouette.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-02",
    slug: "morning-mist-over-the-ridge",
    title: "Morning Mist Over the Ridge",
    category: "Nature",
    location: "Dolomites",
    year: "2026",
    aspect: "landscape",
    featured: true,
    camera: "Sony A7C II",
    lens: "35mm f/1.8",
    settings: "f/8.0 · 1/250s · ISO 100",
    caption:
      "Woke up at 5:30 AM freezing in a windbreaker. Ten minutes later the clouds parted just enough for this quiet blue-green layer.",
    r2Key: "nature/morning-mist-ridge.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "ph-03",
    slug: "window-light-and-coffee",
    title: "Window Light & Quiet Thought",
    category: "Portraits",
    location: "Paris",
    year: "2026",
    aspect: "portrait",
    featured: true,
    camera: "Fujifilm X100VI",
    lens: "23mm f/2",
    settings: "f/2.0 · 1/320s · ISO 200",
    caption:
      "A candid frame of a friend looking out the café window while it drizzled outside. Zero posing, just honest light.",
    r2Key: "portraits/window-light-coffee.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-04",
    slug: "rain-on-shinjuku-glass",
    title: "After the Rain",
    category: "Street",
    location: "Tokyo",
    year: "2025",
    aspect: "portrait",
    featured: true,
    camera: "Contax G2",
    lens: "45mm f/2 · Portra 400",
    settings: "f/2.8 · 1/500s",
    caption:
      "I love how wet pavement turns an ordinary street into a mirror. Shot on my last frame of Portra 400 before heading back.",
    r2Key: "street/after-the-rain.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-05",
    slug: "concrete-and-noon-shadow",
    title: "Concrete & Noon Shadow",
    category: "Architecture",
    location: "Zurich",
    year: "2026",
    aspect: "square",
    featured: true,
    camera: "Ricoh GR IIIx",
    lens: "40mm f/2.8",
    settings: "f/8.0 · 1/400s · ISO 100",
    caption:
      "Usually I avoid harsh midday sun, unless there is a clean wall and strong geometry to play with.",
    r2Key: "architecture/concrete-noon-shadow.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-06",
    slug: "nordic-twilight-silence",
    title: "Nordic Twilight Silence",
    category: "Nature",
    location: "Lofoten",
    year: "2025",
    aspect: "landscape",
    camera: "Sony A7C II",
    lens: "24mm f/2.8",
    settings: "f/9.0 · 1/4s · ISO 100",
    caption:
      "The kind of silence you only hear near cold water at dusk. Sat on a rock for forty minutes just watching the sky shift.",
    r2Key: "nature/nordic-twilight-silence.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "ph-07",
    slug: "monochrome-glance",
    title: "Monochrome Glance",
    category: "Portraits",
    location: "Milan",
    year: "2026",
    aspect: "portrait",
    camera: "Ricoh GR IIIx",
    lens: "40mm f/2.8",
    settings: "f/2.8 · 1/500s · ISO 200",
    caption:
      "Converted to black and white because the light and expression said everything without color.",
    r2Key: "portraits/monochrome-glance.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-08",
    slug: "courtyard-timber-and-glass",
    title: "Timber, Glass & Stillness",
    category: "Architecture",
    location: "Copenhagen",
    year: "2026",
    aspect: "portrait",
    camera: "Fujifilm X100VI",
    lens: "23mm f/2",
    settings: "f/5.6 · 1/160s · ISO 160",
    caption:
      "Wandered into an empty courtyard on a Sunday afternoon. Loved how the indoor plants softened the clean lines.",
    r2Key: "architecture/timber-glass-stillness.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-09",
    slug: "first-light-on-ochre-sand",
    title: "First Light on Ochre Sand",
    category: "Nature",
    location: "Namibia",
    year: "2025",
    aspect: "portrait",
    camera: "Sony A7C II",
    lens: "85mm f/1.8",
    settings: "f/8.0 · 1/500s · ISO 100",
    caption:
      "A sharp ridge splitting warm morning light and deep shadow. Still one of my favorite minimalist frames.",
    r2Key: "nature/ochre-sand-first-light.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-10",
    slug: "prism-and-afternoon-sun",
    title: "Prism & Afternoon Sun",
    category: "Everyday",
    location: "Home",
    year: "2026",
    aspect: "square",
    camera: "Fujifilm X100VI",
    lens: "23mm f/2",
    settings: "f/2.8 · 1/200s · ISO 160",
    caption:
      "Experimenting with a cheap glass prism by the living room window on a lazy Sunday.",
    r2Key: "everyday/prism-afternoon-sun.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1508186225823-0963cf9ab0de?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-11",
    slug: "quiet-coastal-walk",
    title: "Quiet Coastal Walk",
    category: "Street",
    location: "Big Sur",
    year: "2025",
    aspect: "landscape",
    camera: "Contax G2",
    lens: "45mm f/2",
    settings: "f/4.0 · 1/640s · ISO 400",
    caption:
      "Two silhouettes against coastal fog—clicked from across the trail before the mist swallowed the view.",
    r2Key: "street/quiet-coastal-walk.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "ph-12",
    slug: "evening-lanterns-garden",
    title: "Evening Lanterns",
    category: "Everyday",
    location: "Provence",
    year: "2025",
    aspect: "landscape",
    camera: "Fujifilm X100VI",
    lens: "23mm f/2",
    settings: "f/2.2 · 1/250s · ISO 400",
    caption:
      "Warm string lights flickering on just as dinner conversations stretched into the night.",
    r2Key: "everyday/evening-lanterns.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85",
  },
];

export const moodCollections = [
  {
    title: "Quiet Streets",
    category: "Street" as PhotoCategory,
    description: "Rain reflections, passing silhouettes, and unhurried corners.",
    photo: photos[3],
  },
  {
    title: "Chasing Light",
    category: "Nature" as PhotoCategory,
    description: "Dawn ridges, coastal mist, and wide open horizons.",
    photo: photos[1],
  },
  {
    title: "Human Moments",
    category: "Portraits" as PhotoCategory,
    description: "Unposed glances and warm natural window light.",
    photo: photos[2],
  },
  {
    title: "Everyday & Form",
    category: "Everyday" as PhotoCategory,
    description: "Small Sunday experiments, shadows, and details at home.",
    photo: photos[0],
  },
];
