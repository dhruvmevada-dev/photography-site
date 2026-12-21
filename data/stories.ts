import type { MediaSource } from "@/lib/media";

export interface StoryItem extends MediaSource {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
}

export const stories: StoryItem[] = [
  {
    slug: "chasing-blue-hour-in-kyoto",
    title: "Chasing Blue Hour in Kyoto’s Quiet Alleys",
    category: "Travel Essay",
    date: "November 2026",
    readTime: "4 min read",
    excerpt:
      "Why slowing down with a single 28mm prime lens changes the way you notice rain, lantern glow, and human stillness.",
    r2Key: "stories/kyoto-blue-hour.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=85",
    content: [
      "Most photographers arrive in Kyoto with a checklist of famous shrines and a backpack heavy with zoom lenses. On my third trip, I left everything behind except a single compact 28mm prime and a handful of 35mm film rolls.",
      "The magic happens in the twenty minutes after sunset—when paper lanterns warm the cedar facades while the sky overhead turns a deep cobalt. Limiting yourself to one focal length forces you to move with your feet, engage with the environment, and wait for a frame to compose itself.",
      "Every photograph in this series was captured handheld without artificial lighting, preserving the natural grain and quiet atmosphere of late autumn rain.",
    ],
  },
  {
    slug: "natural-light-portrait-philosophy",
    title: "The Art of Unhurried Natural-Light Portraiture",
    category: "Behind the Lens",
    date: "October 2026",
    readTime: "5 min read",
    excerpt:
      "How ten minutes of conversation before lifting the camera produces portraits that feel honest, relaxed, and timeless.",
    r2Key: "stories/natural-light-portraiture.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=85",
    content: [
      "A great portrait is rarely about the sharpest lens or the most complex strobe setup. It begins with trust. Before a single shutter clicks, I spend time talking with my subject—observing how they stand, how they laugh, and where their attention naturally settles.",
      "North-facing window light remains my favorite tool. It wraps gently around facial contours, keeps shadows soft and painterly, and lets the subject forget they are in a studio.",
      "When you strip away technical friction, what remains on the sensor—or the film negative—is genuine presence.",
    ],
  },
  {
    slug: "archiving-memories-for-print",
    title: "Color Grading for Print & Long-Term Archives",
    category: "Craft & Workflow",
    date: "September 2026",
    readTime: "3 min read",
    excerpt:
      "Notes on building a calibrated color pipeline so digital galleries and museum-grade cotton rag prints match effortlessly.",
    r2Key: "stories/color-grading-print.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1400&q=85",
    content: [
      "Screens emit light; paper reflects it. That single distinction explains why so many high-contrast edits look electric on an OLED display yet muddy when printed.",
      "In our studio workflow, every commissioned gallery is graded with soft-proofing profiles from the very first pass. We protect highlight roll-off, keep greens organic rather than neon, and preserve subtle shadow detail.",
      "Whether your photographs live on a high-speed Cloudflare R2 web gallery or framed on linen mat board, the color story stays consistent for decades.",
    ],
  },
];
