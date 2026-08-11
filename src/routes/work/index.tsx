import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Nav } from "@/components/site/Hero";
import { Contact } from "@/components/site/Social";
import { projects, ProjectCategory } from "@/data/projects";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/work/")({
  component: WorkGallery,
});

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "UI/UX",
  "Web Design",
  "Visual Design",
  "Branding",
  "Banners",
  "Social Media",
  "Marketing",
];

function WorkGallery() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects = projects.filter(
    (p) => activeCategory === "All" || p.category.includes(activeCategory as ProjectCategory)
  );

  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Nav />
      <main className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <header className="mb-16 md:mb-24">
            <h1 className="font-display text-5xl tracking-tight sm:text-6xl md:text-7xl">
              Selected Work
            </h1>
            <p className="mt-6 max-w-2xl font-sans text-lg text-muted-foreground">
              A collection of selected UI/UX, web, visual design, and creative projects.
            </p>
          </header>

          <div className="mb-12 flex flex-wrap gap-2 md:gap-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-6 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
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
                  <a href={project.pdfPath} target="_blank" rel="noopener noreferrer" className="group block h-full">
                    <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted/30">
                      {project.cover ? (
                        <motion.img
                          src={project.cover}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-muted transition-transform duration-700 ease-out group-hover:scale-105">
                           <span className="font-display text-4xl text-muted-foreground">{project.title.charAt(0)}</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
                      <div className="absolute bottom-6 right-6 flex items-center justify-center rounded-full bg-background/90 p-3 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:opacity-100 group-hover:-translate-y-1">
                        <ArrowRight className="h-4 w-4 text-foreground" />
                      </div>
                    </div>
                    <h3 className="font-display text-2xl tracking-tight">{project.title}</h3>
                    <p className="mt-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      {project.tags ? project.tags.join(" · ") : project.category.join(" · ")}
                    </p>
                  </a>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {filteredProjects.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-24 text-center font-sans text-muted-foreground"
              >
                No projects found in this category.
              </motion.div>
            )}
          </motion.div>
        </div>
      </main>
      <Contact />
    </div>
  );
}
