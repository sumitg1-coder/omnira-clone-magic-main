import { motion } from "motion/react";
import { AnimatedText, Blobs, Marquee, Reveal, SectionLabel, TiltCard } from "./primitives";
import portrait from "@/assets/studio-flatlay.jpg";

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
    <section id="about" className="relative overflow-hidden border-t border-border py-28">
      <Blobs />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionLabel>About me</SectionLabel>
            <h2 className="mt-6 font-display text-5xl leading-[1.05] sm:text-6xl">
              <AnimatedText text="Colour, type and composition with intent" accentFrom={4} />
            </h2>
            <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-muted-foreground">
              I'm Harshita, a graphic designer skilled at creating visually engaging work with
              strong attention to colour, typography and composition — building concepts from idea
              to final presentation that leave a lasting impact.
            </p>
            <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-8">
              {SOFT_SKILLS.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, type: "spring", stiffness: 220, damping: 16 }}
                  whileHover={{ y: -4, backgroundColor: "var(--secondary)" }}
                  className="rounded-full border border-border bg-card px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <TiltCard>
              <div className="relative overflow-hidden rounded-[2.5rem] border border-border/80 bg-card p-3 shadow-2xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem]">
                  <img
                    src="/about-portrait.png"
                    alt="Harshita - Graphic & Visual Designer"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2rem]" />
                  <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-card/85 px-6 py-4 font-sans text-[10px] font-medium uppercase tracking-[0.3em] backdrop-blur-md border-t border-border/50">
                    <span className="font-semibold text-foreground">Harshita — Designer</span>
                    <span className="text-primary font-bold">Behance / harshita15</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        <div className="mt-20">
          <Marquee items={["Branding", "Packaging", "Typography", "Storytelling"]} />
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="education" className="relative border-t border-border py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>Education</SectionLabel>
        </Reveal>
        <h2 className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] sm:text-6xl">
          <AnimatedText text="Engineering discipline, design instinct" accentFrom={2} />
        </h2>

        <div className="relative mt-14 border-l border-border pl-8">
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
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
                className="relative mb-6 rounded-3xl border border-border bg-card p-9 shadow-[var(--shadow-soft)]"
              >
                <span className="absolute -left-[2.6rem] top-11 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                <div className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-primary">
                  {e.years}
                </div>
                <h3 className="mt-4 font-display text-3xl">{e.place}</h3>
                <p className="mt-2 font-sans text-sm text-muted-foreground">{e.detail}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}