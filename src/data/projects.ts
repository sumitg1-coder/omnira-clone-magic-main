export type ProjectCategory = 
  | "UI/UX" 
  | "Web Design" 
  | "Visual Design" 
  | "Branding" 
  | "Banners" 
  | "Social Media" 
  | "Marketing";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory[];
  pdfPath: string; // The path to the PDF to open
  
  // Optional fields
  tags?: string[];
  description?: string;
  client?: string;
  year?: string;
  role?: string;
  tools?: string[];
  cover?: string; // Optional cover image, if absent a fallback will be used
}

export const projects: Project[] = [
  {
    id: "genesis-classes",
    title: "Genesis Classes - Doctor's Day Campaign",
    category: ["Marketing", "Social Media", "Branding"],
    pdfPath: "/projects/genesis-classes.pdf",
    cover: "/projects/genesis-classes.png",
    client: "Genesis Classes",
    tags: ["NEET Preparation", "Doctor's Day", "Social Media"],
    year: "2024",
    role: "Designer",
    tools: ["Photoshop", "Illustrator"],
    description: "Marketing campaign for Genesis Classes targeting NEET aspirants. It emphasizes the importance of daily routines, complete syllabus test series, and a special Doctor's Day message to inspire students to keep preparing.",
  },
  {
    id: "nature-farm-pehowa",
    title: "Nature Farm Pehowa - Summer Promotion",
    category: ["Marketing", "Social Media", "Visual Design"],
    pdfPath: "/projects/nature-farm.pdf",
    cover: "/projects/nature-farm.png",
    client: "Nature Farm Pehowa",
    tags: ["Resort", "Food & Beverage", "Summer Campaign"],
    year: "2024",
    role: "Designer",
    tools: ["Photoshop", "Illustrator"],
    description: "Promotional material for Nature Farm in Pehowa, highlighting the resort's pool party experience, creamy pasta dishes, and presenting it as a stress-free, traffic-free alternative to Gurgaon getaways.",
  },
  {
    id: "meiosis-publications-branding",
    title: "Meiosis Publications - Book Design & Layout",
    category: ["Branding", "Visual Design"],
    pdfPath: "/projects/meiosis-publications.pdf",
    cover: "/projects/meiosis-publications.png",
    client: "Meiosis Publications",
    tags: ["Book Design", "Visual System", "Cover Art"],
    year: "2024",
    role: "Lead Designer",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    description: "Branding and book cover design for Meiosis Publications' Chapterwise Mind Maps. Created a cohesive visual system using custom subject-specific illustration styles (Mathematics, Physics, Chemistry, Biology) and clear typographic hierarchies for rapid syllabus revision.",
  },
  {
    id: "meiosis-publications-product",
    title: "Meiosis Publications - Chapterwise Mind Maps (JEE / NEET)",
    category: ["Visual Design", "Marketing"],
    pdfPath: "/projects/meiosis-publications.pdf",
    cover: "/projects/meiosis-publications.png",
    client: "Meiosis Publications",
    tags: ["Study Gear", "Mind Maps", "Physical Product"],
    year: "2024",
    role: "Product Designer",
    tools: ["Photoshop", "Illustrator"],
    description: "Designed a premium physical study gear featuring '1 Page = 1 Chapter' formatting. Engineered product features including high-bulk durable paper, easy-tear perforated pages, tangle-free spiral binding, and integrated adhesive wall-pasting strips for seamless workspace setup.",
  }
];
