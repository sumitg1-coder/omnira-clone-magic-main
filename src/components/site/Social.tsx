import { motion } from "motion/react";
import { AnimatedText, Magnetic, Reveal, SectionLabel } from "./primitives";

const APPROACH = [
  { step: "Idea", copy: "Understand the brand, audience and the feeling the design has to carry." },
  { step: "Direction", copy: "Explore colour, typography and composition until one route clearly wins." },
  { step: "Craft", copy: "Build the artwork with careful spacing, hierarchy and print-ready detail." },
  { step: "Presentation", copy: "Place the design in realistic mockups so it can be judged in the real world." },
];

export function Testimonials() {
  return (
    <section className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionLabel>How I work</SectionLabel>
        </Reveal>
        <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] sm:mt-6 sm:text-5xl lg:text-6xl">
          <AnimatedText text="From first sketch to final mockup" accentFrom={3} />
        </h2>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
          {APPROACH.map((a, i) => (
            <Reveal key={a.step} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
                className="group h-full rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:rounded-3xl sm:p-8"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-display text-lg text-primary transition-transform duration-500 group-hover:rotate-12 sm:h-12 sm:w-12 sm:text-xl">
                  {i + 1}
                </div>
                <h3 className="mt-5 font-display text-xl sm:mt-6 sm:text-2xl">{a.step}</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground sm:mt-3">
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
    <footer id="contact" className="relative overflow-hidden border-t border-border py-20 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionLabel>Contact</SectionLabel>
        </Reveal>

        {/* Large headline — scales gracefully from 320px to 2150px */}
        <h2 className="mt-6 font-display text-[2.4rem] leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl sm:mt-8">
          <AnimatedText text="Let's make something lovely" accentFrom={2} />
        </h2>

        {/* CTA buttons — stack on very small screens, wrap gracefully */}
        <div className="mt-8 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:flex-wrap sm:gap-4">
          <Magnetic>
            <a
              href="mailto:designsbyharshitaa@gmail.com"
              className="block rounded-full bg-primary px-6 py-3.5 text-center font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground shadow-[var(--shadow-soft)] transition-colors hover:bg-primary/90 sm:inline-block sm:px-8 sm:py-4 sm:text-[11px] sm:tracking-[0.25em]"
            >
              designsbyharshitaa@gmail.com
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="tel:9416033300"
              className="block rounded-full border border-border bg-card px-6 py-3.5 text-center font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary hover:text-primary sm:inline-block sm:px-8 sm:py-4 sm:text-[11px] sm:tracking-[0.25em]"
            >
              +91 94160 33300
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="https://www.behance.net/harshita15"
              target="_blank"
              rel="noreferrer"
              className="block rounded-full border border-border bg-card px-6 py-3.5 text-center font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary hover:text-primary sm:inline-block sm:px-8 sm:py-4 sm:text-[11px] sm:tracking-[0.25em]"
            >
              Behance ↗
            </a>
          </Magnetic>
        </div>

        {/* Footer bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-6 font-sans text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground sm:mt-20 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pt-8">
          <span>© {new Date().getFullYear()} Harshita — Graphic &amp; Visual Designer</span>
          <div className="flex flex-wrap gap-5 sm:gap-8">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="transition-colors hover:text-primary"
            >
              Back to top
            </a>
            <a href="/work" className="transition-colors hover:text-primary">Work</a>
            <a href="/#education" className="transition-colors hover:text-primary">Education</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
