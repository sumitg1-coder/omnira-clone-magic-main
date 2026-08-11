import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Nav } from "@/components/site/Hero";
import { Contact } from "@/components/site/Social";
import { projects, type ProjectCategory } from "@/data/projects";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/work/")({
  component: WorkGallery,
});

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Social Media",
  "Marketing",
  "Visual Design",
  "Branding",
  "Packaging",
  "Real Estate",
];

function WorkGallery() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects = projects.filter(
    (p) => activeCategory === "All" || p.category.includes(activeCategory as ProjectCategory)
  );

  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Nav />
      <main className="pb-20 pt-24 sm:pb-24 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">

          {/* Header */}
          <header className="mb-10 sm:mb-16 md:mb-24">
            <h1 className="font-display text-4xl tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Selected Work
            </h1>
            <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              Visual design, social media creatives, packaging and real estate marketing.
            </p>
          </header>

          {/* Filter tabs — scroll horizontally on small screens */}
          <div className="mb-8 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:mb-12 sm:overflow-visible sm:px-0">
            <div className="flex w-max gap-2 pb-1 sm:w-auto sm:flex-wrap sm:pb-0 md:gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 rounded-full px-4 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] transition-all duration-300 sm:px-6 sm:py-2.5 sm:text-[11px] ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid — 1-col mobile, 2-col md+ */}
          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to="/work/$projectId"
                    params={{ projectId: project.id }}
                    className="group block h-full"
                  >
                    {/* Thumbnail */}
                    <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted/30 sm:mb-5 sm:rounded-2xl">
                      <img
                        src={project.cover}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
                      {/* Hover arrow badge */}
                      <div className="absolute bottom-4 right-4 flex items-center justify-center rounded-full bg-background/90 p-2.5 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:opacity-100 group-hover:-translate-y-1 sm:bottom-5 sm:right-5 sm:p-3">
                        <ArrowRight className="h-3.5 w-3.5 text-foreground sm:h-4 sm:w-4" />
                      </div>
                    </div>

                    <h3 className="font-display text-xl tracking-tight sm:text-2xl">{project.title}</h3>
                    <p className="mt-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:mt-2 sm:text-[11px]">
                      {project.tags ? project.tags.slice(0, 2).join(" · ") : project.category.join(" · ")}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredProjects.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-20 text-center font-sans text-sm text-muted-foreground sm:py-24"
              >
                No projects in this category.
              </motion.div>
            )}
          </motion.div>
        </div>
      </main>
      <Contact />
    </div>
  );
}
