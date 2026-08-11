import { motion } from "motion/react";
import { Reveal, SectionLabel, AnimatedText } from "./primitives";

const EXPERIENCES = [
  {
    id: "indiefluence",
    icon: "IF",
    badge: "Internship",
    role: "Graphic Design Intern",
    company: "Indiefluence",
    details: "3 months · 2024 · Remote",
    description:
      "Contributed to social media visual content, brand collateral, and campaign creatives for indie creators and small businesses. Worked closely with the marketing team to deliver scroll-stopping designs on tight timelines.",
    tags: ["Social Media Design", "Brand Collateral", "Canva", "Figma", "Campaign Creatives"],
  },
  {
    id: "freelance",
    icon: "FL",
    badge: "Freelance",
    role: "Brand & Packaging Designer",
    company: "Self-Employed",
    details: "5+ years · 2019 – Present",
    description:
      "Partnered with 30+ clients across food, beauty, and lifestyle to create brands people love — from first-logo startups to packaging rebrands for established names.",
    tags: ["Branding", "Packaging", "Print", "UI/UX", "Illustration"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col items-center text-center">
          <SectionLabel>Work History</SectionLabel>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] sm:mt-6 sm:text-5xl lg:text-6xl">
            My <AnimatedText text="Experience" accentFrom={0} />
          </h2>
        </Reveal>

        {/* Cards — stack on mobile, side-by-side from md with centre line */}
        <div className="relative mt-14 mx-auto max-w-5xl sm:mt-20">
          {/* Centre line — desktop only */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 origin-top bg-border md:block"
          />

          <div className="flex flex-col gap-6 md:gap-0">
            {EXPERIENCES.map((exp, i) => {
              const isEven = i % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className="relative flex flex-col md:flex-row md:items-start md:mb-12 last:md:mb-0"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 top-12 -translate-x-1/2 z-10 hidden md:block">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.2, type: "spring" }}
                      className="h-3 w-3 rounded-full bg-primary ring-4 ring-background"
                    />
                  </div>

                  {/* Card — full width on mobile, half on desktop */}
                  <div
                    className={`w-full md:w-1/2 ${
                      isEven ? "md:pr-10" : "md:pl-10 md:ml-auto"
                    }`}
                  >
                    <Reveal delay={i * 0.15}>
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ type: "spring", stiffness: 240, damping: 18 }}
                        className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:rounded-3xl sm:p-8"
                      >
                        {/* Hover blob */}
                        <motion.span
                          variants={{ hover: { scale: 25, opacity: 1 } }}
                          initial={{ scale: 0, opacity: 0.9 }}
                          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute -right-6 -top-6 z-0 h-16 w-16 rounded-full bg-secondary"
                        />
                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-4 sm:mb-6">
                            <div className="flex h-10 w-10 items-center justify-center rounded-[0.875rem] bg-primary text-primary-foreground font-display text-lg sm:h-12 sm:w-12 sm:rounded-[1rem] sm:text-xl">
                              {exp.icon}
                            </div>
                            <span className="rounded-full bg-background px-3 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-foreground border border-border sm:text-[10px]">
                              {exp.badge}
                            </span>
                          </div>

                          <h3 className="font-display text-2xl sm:text-3xl">{exp.role}</h3>
                          <div className="mt-1.5 font-sans text-sm font-medium text-primary">
                            {exp.company}
                          </div>
                          <div className="mt-2 font-sans text-[10px] uppercase tracking-wider text-muted-foreground sm:text-[11px]">
                            {exp.details}
                          </div>

                          <p className="mt-4 font-sans text-sm leading-relaxed text-muted-foreground sm:mt-6">
                            {exp.description}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4 sm:mt-8 sm:gap-2 sm:pt-6">
                            {exp.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-border bg-background px-2.5 py-1 font-sans text-[9px] font-medium uppercase tracking-[0.15em] text-muted-foreground transition-colors group-hover:border-primary/20 sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.2em]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
