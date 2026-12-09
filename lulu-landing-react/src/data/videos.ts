export type VideoCategory =
  | "Design Systems"
  | "Figma"
  | "AI"
  | "Product Design"
  | "Career";

export type PortfolioVideo = {
  title: string;
  youtubeId: string;
  category: VideoCategory;
  featured?: boolean;
};

export const youtubeChannelUrl = "https://www.youtube.com/@Designwithdestiny";

export const getYoutubeUrl = (youtubeId: string) =>
  `https://www.youtube.com/watch?v=${youtubeId}`;

export const getYoutubeThumbnail = (youtubeId: string) =>
  `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

export const videos: PortfolioVideo[] = [
  {
    title: "Figma Slots: The Feature Every Designer Has Been Waiting For",
    youtubeId: "5qMRKpuCwmk",
    category: "Figma",
    featured: true,
  },
  {
    title: "Design tokens and variables, explained",
    youtubeId: "0-460NCcbHs",
    category: "Design Systems",
  },
  {
    title: "Three things that quietly break a design system",
    youtubeId: "IA82joRUNOg",
    category: "Design Systems",
  },
  {
    title: "Signs your design system is dying",
    youtubeId: "fkQGHyCNP0Q",
    category: "Design Systems",
  },
  {
    title: "Figma Schema 2025: what changed for design systems",
    youtubeId: "d9FU9YFZ2Io",
    category: "Design Systems",
  },
  {
    title: "The AI stack I use as a designer",
    youtubeId: "rKd8y-jNoPw",
    category: "AI",
  },
  {
    title: "How to Install Claude Code as a Designer (Beginner Guide)",
    youtubeId: "RNthGo9gWQE",
    category: "AI",
  },
  {
    title: "My AI Stack as a Senior Product Designer & Design Engineer",
    youtubeId: "T7xF3VX9Bvk",
    category: "Product Design",
  },
  {
    title: "Figma's new grid: hug, FR units and responsive layouts",
    youtubeId: "iwkmyaQ3o4w",
    category: "Figma",
  },
  {
    title: "Figma Tutorial 2025: Full Walkthrough",
    youtubeId: "DznQbsqG9oU",
    category: "Figma",
  },
  {
    title: "The skills designers and engineers need with AI",
    youtubeId: "hSR6yuTYMLM",
    category: "Career",
  },
  {
    title: "How to Get Into UX Design in 2026 / 2027",
    youtubeId: "RMQtBvrxecU",
    category: "Career",
  },
];

export const videoCategories: ("All" | VideoCategory)[] = [
  "All",
  "Design Systems",
  "Figma",
  "AI",
  "Product Design",
  "Career",
];
