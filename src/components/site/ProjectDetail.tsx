import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "motion/react";
import { ArrowLeft, ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Nav } from "@/components/site/Hero";
import { Contact } from "@/components/site/Social";
import { Reveal, SectionLabel, AnimatedText } from "@/components/site/primitives";
import { projects, type Project } from "@/data/projects";

const EASE = [0.16, 1, 0.3, 1] as const;

// ─── Lightbox ────────────────────────────────────────────────────────────────
function Lightbox({
  images,
  startIndex,
  onClose,
}: {
  images: string[];
  startIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const [direction, setDirection] = useState(0);

  const prev = useCallback(() => {
    setDirection(-1);
    setIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  // Touch/swipe support
  const touchStartX = useRef(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) dx < 0 ? next() : prev();
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, prev, next]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? "8%" : "-8%", opacity: 0, scale: 0.97 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? "-8%" : "8%", opacity: 0, scale: 0.97 }),
  };

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/92 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/60 hover:text-white sm:right-6 sm:top-6 sm:h-10 sm:w-10"
        aria-label="Close"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Prev — smaller on mobile */}
      <button
        onClick={(e) => { e.stopPropagation(); prev(); }}
        className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/60 hover:text-white sm:left-6 sm:h-12 sm:w-12 md:left-8"
        aria-label="Previous"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      {/* Image */}
      <div
        className="relative mx-14 flex max-h-[80vh] max-w-[90vw] items-center justify-center sm:mx-20 sm:max-h-[85vh] sm:max-w-4xl lg:max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.img
            key={index}
            src={images[index]}
            alt={`Image ${index + 1}`}
            className="max-h-[80vh] max-w-full rounded-lg object-contain shadow-2xl sm:max-h-[85vh] sm:rounded-xl"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.38, ease: EASE }}
            draggable={false}
          />
        </AnimatePresence>
      </div>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); next(); }}
        className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/60 hover:text-white sm:right-6 sm:h-12 sm:w-12 md:right-8"
        aria-label="Next"
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      {/* Counter */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-sans text-[10px] tracking-[0.2em] text-white/40 sm:text-xs">
        {index + 1} / {images.length}
      </div>
    </motion.div>
  );
}

// ─── Gallery grid ─────────────────────────────────────────────────────────────
function GalleryGrid({
  images,
  onImageClick,
}: {
  images: string[];
  onImageClick: (index: number) => void;
}) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3">
      {images.map((src, i) => (
        <Reveal key={src} delay={i * 0.05}>
          <motion.div
            className="mb-4 break-inside-avoid cursor-zoom-in overflow-hidden rounded-xl bg-muted/40 sm:mb-5 sm:rounded-2xl"
            whileHover={{ scale: 1.012 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            onClick={() => onImageClick(i)}
          >
            <img
              src={src}
              alt={`Gallery image ${i + 1}`}
              className="w-full object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
          </motion.div>
        </Reveal>
      ))}
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function ProjectHero({ project }: { project: Project }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const rawY = useTransform(scrollY, [0, 600], [0, -60]);
  const y = useSpring(rawY, { stiffness: 80, damping: 20 });

  return (
    <div ref={heroRef} className="relative min-h-[60vh] overflow-hidden sm:h-[75vh] sm:min-h-[480px] lg:h-[90vh] lg:min-h-[560px]">
      {/* Cover with parallax */}
      <motion.div className="absolute inset-0 scale-[1.08]" style={{ y }}>
        <motion.img
          src={project.cover}
          alt={project.title}
          className="h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1.08 }}
          transition={{ duration: 1.3, ease: EASE }}
        />
      </motion.div>

      {/* Gradient — dark scrim only at the bottom for text legibility, no white wash */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Text — pinned to bottom, safe padding on all sizes */}
      <div className="absolute bottom-0 left-0 right-0 px-4 pb-10 sm:px-6 sm:pb-14 md:px-10 md:pb-16 lg:px-14">
        <div className="mx-auto max-w-7xl">
          {/* Tags */}
          <motion.div
            className="mb-4 flex flex-wrap gap-1.5 sm:mb-5 sm:gap-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
          >
            {project.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-white/90 sm:px-3 sm:text-[10px] sm:tracking-[0.25em]"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Title — tightly controlled so it never overflows */}
          <h1 className="font-display text-4xl leading-[1.0] text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            <AnimatedText text={project.title} delay={0.1} />
          </h1>

          {/* Meta row */}
          <motion.div
            className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-white/55 sm:mt-5 sm:gap-x-7 sm:text-[11px] sm:tracking-[0.25em]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
          >
            {project.client && <span>{project.client}</span>}
            {project.year && (
              <>
                <span className="h-px w-3 bg-white/30 sm:w-4" />
                <span>{project.year}</span>
              </>
            )}
            {project.role && (
              <>
                <span className="h-px w-3 bg-white/30 sm:w-4" />
                <span>{project.role}</span>
              </>
            )}
          </motion.div>

          {/* Short description */}
          <motion.p
            className="mt-3 max-w-lg font-sans text-xs leading-relaxed text-white/55 sm:mt-4 sm:text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.85, ease: EASE }}
          >
            {project.shortDescription}
          </motion.p>
        </div>
      </div>
    </div>
  );
}

// ─── Next project ──────────────────────────────────────────────────────────────
function NextProject({ current }: { current: Project }) {
  const currentIndex = projects.findIndex((p) => p.id === current.id);
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <section className="border-t border-border">
      <Link to="/work/$projectId" params={{ projectId: next.id }} className="group block">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 md:py-28">
          <Reveal>
            <SectionLabel>Next project</SectionLabel>
          </Reveal>

          <div className="mt-8 flex items-end justify-between gap-4 sm:mt-10 sm:gap-8">
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-3xl leading-tight transition-colors group-hover:text-primary sm:text-4xl md:text-5xl lg:text-6xl">
                <AnimatedText text={next.title} delay={0.05} />
              </h2>
              <p className="mt-2 font-sans text-xs text-muted-foreground sm:mt-3 sm:text-sm">
                {next.shortDescription}
              </p>
            </div>

            <motion.div
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-primary group-hover:text-primary sm:h-14 sm:w-14"
            >
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </motion.div>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-8 aspect-[16/6] w-full overflow-hidden rounded-xl bg-muted/40 sm:mt-12 sm:rounded-2xl">
              <img
                src={next.cover}
                alt={next.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </Link>
    </section>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────
export function ProjectDetail({ projectId }: { projectId: string }) {
  const project = projects.find((p) => p.id === projectId);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="text-center">
          <p className="font-display text-2xl sm:text-3xl">Project not found.</p>
          <Link
            to="/work/"
            className="mt-6 inline-flex items-center gap-2 font-sans text-sm text-primary underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to work
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-background font-sans text-foreground antialiased"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <Nav />

      {/* Back link — clear of nav, uses fixed positioning offset */}
      <motion.div
        className="fixed left-4 top-[4.5rem] z-40 sm:left-6 sm:top-20 md:left-10"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
      >
        <Link
          to="/work/"
          className="flex items-center gap-1.5 rounded-full border border-border/60 bg-background/80 px-3 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground shadow-sm backdrop-blur-sm transition-colors hover:border-primary hover:text-primary sm:gap-2 sm:text-[11px]"
        >
          <ArrowLeft className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          All work
        </Link>
      </motion.div>

      {/* Hero */}
      <ProjectHero project={project} />

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:py-32">
        <Reveal>
          <SectionLabel>The work</SectionLabel>
        </Reveal>
        <motion.p
          className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-muted-foreground sm:mt-4"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        >
          {project.description}
        </motion.p>

        <div className="mt-10 sm:mt-14">
          <GalleryGrid images={project.images} onImageClick={(i) => setLightboxIndex(i)} />
        </div>
      </section>

      {/* Tools */}
      {project.tools && project.tools.length > 0 && (
        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-10 sm:gap-y-4">
                <span className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
                  Tools used
                </span>
                {project.tools.map((tool, i) => (
                  <motion.span
                    key={tool}
                    className="font-display text-lg text-foreground/70 sm:text-xl"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Next project */}
      <NextProject current={project} />

      <Contact />

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={project.images}
            startIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
