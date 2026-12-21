export interface CreativeNote {
  number: string;
  title: string;
  summary: string;
  details: string[];
}

export const creativeNotes: CreativeNote[] = [
  {
    number: "01",
    title: "Wandering Without a Plan",
    summary:
      "Most of my favorite frames happen when I'm not trying to take photos—just walking around a neighborhood, commuting, or traveling light.",
    details: [
      "One small camera in a coat pocket",
      "Zero shot lists or forced itineraries",
      "Staying curious in familiar places",
    ],
  },
  {
    number: "02",
    title: "Waiting for the Light",
    summary:
      "A plain corner becomes a story the moment late-afternoon sun, rain reflections, or mist rolls through it.",
    details: [
      "Golden hour & post-rain blue hour",
      "North-facing window light indoors",
      "Strong shadows & quiet contrast",
    ],
  },
  {
    number: "03",
    title: "Keeping the Honest Moment",
    summary:
      "I prefer unposed expressions, subtle geometry, and frames that feel like a memory rather than a staged production.",
    details: [
      "Minimal editing, natural skin & greens",
      "Occasional 35mm film grain",
      "Imperfections welcome if the mood is right",
    ],
  },
  {
    number: "04",
    title: "Attaching the Story",
    summary:
      "A photo on its own is nice, but remembering where I was standing, what I heard, and why I paused makes it worth sharing.",
    details: [
      "Short field notes on every frame",
      "Longer essays in the Stories journal",
      "Archived cleanly for years to come",
    ],
  },
];
