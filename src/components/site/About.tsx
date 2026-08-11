import { motion } from "motion/react";
import { AnimatedText, Blobs, Marquee, Reveal, SectionLabel, TiltCard } from "./primitives";

const SOFT_SKILLS = [
  "Creative thinking",
  "Time management",
  "Team work",
  "Openness to feedback",
  "Adaptability",
  "Communication skills",
  "Curious to learn",
];

const EDUCATION = [
  {
    years: "2021 — 2025",
    place: "Chitkara University",
    detail: "Bachelor of Engineering",
  },
  {
    years: "2025",
    place: "Ducat Institute",
    detail: "Diploma in Graphic Design & UI/UX",
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-border py-20 sm:py-28">
      <Blobs />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">

          {/* ── Left: copy ── */}
          <Reveal>
            <SectionLabel>About me</SectionLabel>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] sm:text-5xl sm:mt-6 lg:text-6xl">
              <AnimatedText text="Colour, type and composition with intent" accentFrom={4} />
            </h2>
            <p className="mt-5 max-w-md font-sans text-sm leading-relaxed text-muted-foreground sm:mt-6">
              I'm Harshita, a graphic designer skilled at creating visually engaging work with
              strong attention to colour, typography and composition — building concepts from idea
              to final presentation that leave a lasting impact.
            </p>
            <div className="mt-8 flex flex-wrap gap-2.5 border-t border-border pt-7 sm:mt-10 sm:gap-3 sm:pt-8">
              {SOFT_SKILLS.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, type: "spring", stiffness: 220, damping: 16 }}
                  whileHover={{ y: -4, backgroundColor: "var(--secondary)" }}
                  className="rounded-full border border-border bg-card px-3 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.2em]"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </Reveal>

          {/* ── Right: portrait — no border-box look ── */}
          <Reveal delay={0.15}>
            <TiltCard>
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                {/* Soft background glow */}
                <div className="absolute inset-0 -z-10 translate-y-6 scale-90 rounded-[2.5rem] bg-primary/15 blur-3xl" />
                {/* Image container — organic rounded shape, no visible border or padding box */}
                <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl">
                  <img
                    src="/about-portrait.png"
                    alt="Harshita — Graphic & Visual Designer"
                    className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                  {/* Subtle inner vignette for depth */}
                  <div className="pointer-events-none absolute inset-0 rounded-[2rem] shadow-[inset_0_0_40px_rgba(0,0,0,0.08)] sm:rounded-[2.5rem]" />
                </div>
                {/* Floating info badge — sits below/over image */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-border/50 bg-background/85 px-4 py-3 shadow-lg backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5 sm:px-5">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-foreground sm:text-[11px]">
                    Harshita · Designer
                  </span>
                  <a
                    href="https://www.behance.net/harshita15"
                    target="_blank"
                    rel="noreferrer"
                    className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-primary transition-colors hover:text-primary/80 sm:text-[11px]"
                  >
                    Behance ↗
                  </a>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        <div className="mt-16 sm:mt-20">
          <Marquee items={["Branding", "Packaging", "Typography", "Storytelling"]} />
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="education" className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionLabel>Education</SectionLabel>
        </Reveal>
        <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] sm:mt-6 sm:text-5xl lg:text-6xl">
          <AnimatedText text="Engineering discipline, design instinct" accentFrom={2} />
        </h2>

        <div className="relative mt-12 border-l border-border pl-6 sm:mt-14 sm:pl-8">
          <motion.span
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -left-px top-0 h-full w-px origin-top bg-primary"
          />
          {EDUCATION.map((e, i) => (
            <Reveal key={e.place} delay={i * 0.15}>
              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
                className="relative mb-5 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:mb-6 sm:rounded-3xl sm:p-9"
              >
                <span className="absolute -left-[2.1rem] top-8 h-3 w-3 rounded-full bg-primary ring-4 ring-background sm:-left-[2.6rem] sm:top-11" />
                <div className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-primary">
                  {e.years}
                </div>
                <h3 className="mt-3 font-display text-2xl sm:mt-4 sm:text-3xl">{e.place}</h3>
                <p className="mt-1.5 font-sans text-sm text-muted-foreground">{e.detail}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
