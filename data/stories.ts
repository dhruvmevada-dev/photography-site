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
    category: "Travel Note",
    date: "November 2026",
    readTime: "4 min read",
    excerpt:
      "Why leaving the heavy bag behind and walking with one tiny fixed-lens camera changed how I notice rain, lanterns, and stillness.",
    r2Key: "stories/kyoto-blue-hour.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=85",
    content: [
      "I used to overthink gear every time I went somewhere new. On this trip, I slipped a single compact camera into my jacket pocket and promised myself I wouldn't chase landmarks.",
      "The best twenty minutes of the day happen right after sunset—when paper lanterns warm the wooden walls while the sky overhead turns deep cobalt. With only one focal length, you stop zooming and start paying attention to where you stand.",
      "Every frame from that evening was clicked handheld in light rain. None of them were planned, which is exactly why they still bring back the sound of footsteps on wet stone.",
    ],
  },
  {
    slug: "why-i-only-shoot-when-it-feels-right",
    title: "Why I Only Click Pictures When Something Makes Me Pause",
    category: "Personal Reflection",
    date: "October 2026",
    readTime: "3 min read",
    excerpt:
      "Photography isn't my job—it's how I slow down. Sometimes I go weeks without taking a single photo, and that's okay.",
    r2Key: "stories/why-i-pause.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=85",
    content: [
      "There is zero pressure when photography is purely yours. No client brief, no deadline, no algorithm to feed. Some weeks my camera stays on the shelf, and other days a single patch of sunlight across a coffee table pulls me right back in.",
      "I like shooting things that feel quiet: a friend lost in thought by a window, a stray shadow on concrete, or mist drifting over a hill at dawn.",
      "This site is simply a place to keep those random frames together with the small memories attached to them.",
    ],
  },
  {
    slug: "learning-to-love-imperfect-frames",
    title: "Learning to Love Grain, Soft Focus & Imperfect Frames",
    category: "On Craft",
    date: "September 2026",
    readTime: "3 min read",
    excerpt:
      "The sharpest photo isn't always the one you remember. Sometimes a slight motion blur or film grain holds the mood far better.",
    r2Key: "stories/imperfect-frames.jpg",
    fallbackUrl:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1400&q=85",
    content: [
      "Early on, I deleted any picture that wasn't tack-sharp. Over time I realized the photos I kept revisiting were the slightly imperfect ones—captured in a split second before the moment vanished.",
      "Warm tones, gentle shadows, and a bit of grain feel closer to how human memory actually works.",
      "When I edit, I try not to over-process. Just enough to match how the light felt in person.",
    ],
  },
];
