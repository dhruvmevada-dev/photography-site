export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation & Planning",
    summary:
      "We align on your visual story, moodboard, locations, wardrobe palette, and optimal natural-light timing.",
    deliverables: [
      "Creative direction & shot list",
      "Location scouting & lighting schedule",
      "Transparent scope & licensing",
    ],
  },
  {
    number: "02",
    title: "Creative Shoot",
    summary:
      "Unhurried on-location or studio direction combining medium-format digital clarity with optional 35mm film.",
    deliverables: [
      "Relaxed, guided posing & candid coverage",
      "Tethered preview for commercial shoots",
      "Dual-card redundant capture",
    ],
  },
  {
    number: "03",
    title: "Editing & Retouching",
    summary:
      "Hand-curated selection and bespoke color grading tailored for timeless skin tones, rich greens, and print fidelity.",
    deliverables: [
      "Signature film-inspired color grade",
      "Natural, non-destructive retouching",
      "Web & print-ready aspect ratios",
    ],
  },
  {
    number: "04",
    title: "Delivery of Final Memories",
    summary:
      "Fast, high-resolution delivery via private cloud gallery backed by global edge storage and archival print options.",
    deliverables: [
      "Full-resolution & web-optimized downloads",
      "Shareable private client gallery",
      "Fine-art print & album curation",
    ],
  },
];
