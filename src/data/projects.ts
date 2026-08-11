export type ProjectCategory =
  | "UI/UX"
  | "Web Design"
  | "Visual Design"
  | "Branding"
  | "Banners"
  | "Social Media"
  | "Marketing"
  | "Packaging"
  | "Real Estate";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory[];
  pdfPath?: string;
  cover: string;
  images: string[];
  shortDescription: string;
  tags?: string[];
  description?: string;
  client?: string;
  year?: string;
  role?: string;
  tools?: string[];
}

export const projects: Project[] = [
  {
    id: "genesis-classes",
    title: "Genesis Classes",
    shortDescription: "Ad creatives for a NEET coaching institute built to inspire aspirants.",
    category: ["Social Media", "Marketing"],
    cover: "/projects/genesis-classes/cover.jpg",
    // Gallery images coming soon — drop files at /projects/genesis-classes/01.jpg etc.
    images: [
      "/projects/genesis-classes/cover.jpg",
    ],
    client: "Genesis Classes",
    tags: ["NEET Preparation", "Ad Creatives", "Social Media Design"],
    year: "2024",
    role: "Graphic Designer",
    tools: ["Photoshop", "Illustrator"],
    description:
      "Marketing campaign for Genesis Classes targeting NEET aspirants. Emphasises daily routines, complete syllabus test series, and a special Doctor's Day message to inspire students to keep preparing.",
  },
  {
    id: "nature-farm-pehowa",
    title: "Nature Farm Pehowa",
    shortDescription: "Social media creatives for a farmhouse resort with a summer escape story.",
    category: ["Social Media", "Marketing"],
    cover: "/projects/nature-farm-pehowa/cover.jpg",
    // Gallery images coming soon — drop files at /projects/nature-farm-pehowa/01.jpg etc.
    images: [
      "/projects/nature-farm-pehowa/cover.jpg",
    ],
    client: "Nature Farm Pehowa",
    tags: ["Resort & Lifestyle", "Social Media Design", "Summer Campaign"],
    year: "2024",
    role: "Graphic Designer",
    tools: ["Photoshop", "Illustrator"],
    description:
      "Promotional material highlighting the resort's pool party experience, food, and a stress-free alternative to city life — built for feeds and stories.",
  },
  {
    id: "meiosis-publications",
    title: "Meiosis Publications",
    shortDescription: "Product packaging and marketing creatives for JEE/NEET flashcard books.",
    category: ["Branding", "Visual Design", "Packaging", "Marketing"],
    cover: "/projects/meiosis-publications/cover.jpg",
    images: [
      "/projects/meiosis-publications/01.jpg",
      "/projects/meiosis-publications/02.jpg",
      "/projects/meiosis-publications/03.jpg",
      "/projects/meiosis-publications/04.jpg",
      "/projects/meiosis-publications/05.jpg",
      "/projects/meiosis-publications/06.jpg",
      "/projects/meiosis-publications/07.jpg",
      "/projects/meiosis-publications/08.jpg",
      "/projects/meiosis-publications/09.jpg",
      "/projects/meiosis-publications/10.jpg",
      "/projects/meiosis-publications/11.jpg",
      "/projects/meiosis-publications/12.jpg",
      "/projects/meiosis-publications/13.jpg",
      "/projects/meiosis-publications/14.jpg",
      "/projects/meiosis-publications/15.jpg",
      "/projects/meiosis-publications/16.jpg",
      "/projects/meiosis-publications/17.jpg",
      "/projects/meiosis-publications/18.jpg",
    ],
    client: "Meiosis Publications",
    tags: ["Book Design", "Product Packaging", "Educational"],
    year: "2024",
    role: "Lead Designer",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    description:
      "Cohesive visual system for Chapterwise Mind Maps and flashcard books — subject-specific illustration styles, bold typographic hierarchy, and premium physical product design built for JEE and NEET aspirants.",
  },
  {
    id: "chalet-estate",
    title: "Chalet Estate",
    shortDescription: "Premium marketing creatives for a Kasauli hill-view real estate brand.",
    category: ["Real Estate", "Marketing", "Visual Design"],
    cover: "/projects/chalet-estate/cover.jpg",
    images: [
      "/projects/chalet-estate/01.jpg",
      "/projects/chalet-estate/02.jpg",
      "/projects/chalet-estate/03.jpg",
      "/projects/chalet-estate/04.jpg",
      "/projects/chalet-estate/05.jpg",
      "/projects/chalet-estate/06.jpg",
      "/projects/chalet-estate/07.jpg",
      "/projects/chalet-estate/08.jpg",
      "/projects/chalet-estate/09.jpg",
      "/projects/chalet-estate/10.jpg",
      "/projects/chalet-estate/11.jpg",
    ],
    client: "Chalet Estate",
    tags: ["Real Estate Marketing", "Luxury", "Kasauli"],
    year: "2024",
    role: "Graphic Designer",
    tools: ["Photoshop", "Illustrator"],
    description:
      "Premium visual language for a hill-view property brand in Kasauli — crafted to convey exclusivity, tranquillity, and aspirational mountain living.",
  },
  {
    id: "room-ki-photo",
    title: "Room ki Photo",
    shortDescription: "Lifestyle carousel creatives for a home decor and room styling Instagram brand.",
    category: ["Social Media", "Visual Design"],
    cover: "/projects/room-ki-photo/cover.jpg",
    // Gallery images coming soon — drop files at /projects/room-ki-photo/01.jpg etc.
    images: [
      "/projects/room-ki-photo/cover.jpg",
    ],
    client: "Room ki Photo",
    tags: ["Home Decor", "Lifestyle Creatives", "Instagram"],
    year: "2024",
    role: "Graphic Designer",
    tools: ["Photoshop", "Illustrator"],
    description:
      "Scroll-stopping lifestyle carousel creatives for a room styling Instagram brand — warm palettes, editorial layouts, and aspirational interior scenes built for engagement.",
  },
];
