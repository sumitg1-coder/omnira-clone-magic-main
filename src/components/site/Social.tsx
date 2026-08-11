import { motion } from "motion/react";
import { AnimatedText, Magnetic, Reveal, SectionLabel } from "./primitives";

const APPROACH = [
  {
    step: "Idea",
    copy: "Understand the brand, audience and the feeling the design has to carry.",
  },
  {
    step: "Direction",
    copy: "Explore colour, typography and composition until one route clearly wins.",
  },
  {
    step: "Craft",
    copy: "Build the artwork with careful spacing, hierarchy and print-ready detail.",
  },
  {
    step: "Presentation",
    copy: "Place the design in realistic mockups so it can be judged in the real world.",
  },
];

export function Testimonials() {
  return (
    <section className="relative border-t border-border py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>How I work</SectionLabel>
        </Reveal>
        <h2 className="mt-6 max-w-2xl font-display text-5xl leading-[1.05] sm:text-6xl">
          <AnimatedText text="From first sketch to final mockup" accentFrom={3} />
        </h2>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {APPROACH.map((a, i) => (
            <Reveal key={a.step} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
                className="group h-full rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-soft)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary font-display text-xl text-primary transition-transform duration-500 group-hover:rotate-12">
                  {i + 1}
                </div>
                <h3 className="mt-6 font-display text-2xl">{a.step}</h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
                  {a.copy}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-border py-28">
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>Contact</SectionLabel>
        </Reveal>
        <h2 className="mt-8 font-display text-6xl leading-[0.95] sm:text-8xl lg:text-9xl">
          <AnimatedText text="Let's make something lovely" accentFrom={2} />
        </h2>

        <div className="mt-12 flex flex-wrap gap-4">
          <Magnetic>
            <a
              href="mailto:designsbyharshitaa@gmail.com"
              className="inline-block rounded-full bg-primary px-8 py-4 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-primary-foreground shadow-[var(--shadow-soft)]"
            >
              designsbyharshitaa@gmail.com
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="tel:9416033300"
              className="inline-block rounded-full border border-border bg-card px-8 py-4 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              +91 94160 33300
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="https://www.behance.net/harshita15"
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full border border-border bg-card px-8 py-4 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Behance ↗
            </a>
          </Magnetic>
        </div>

        <div className="mt-24 flex flex-col gap-6 border-t border-border pt-8 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Harshita — Graphic &amp; Visual Designer</span>
          <div className="flex gap-8">
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }} className="transition-colors hover:text-primary">
              Back to top
            </a>
            <a href="/work" className="transition-colors hover:text-primary">
              Work
            </a>
            <a href="/#education" className="transition-colors hover:text-primary">
              Education
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}