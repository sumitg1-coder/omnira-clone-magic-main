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
    description: "Contributed to social media visual content, brand collateral, and campaign creatives for indie creators and small businesses. Worked closely with the marketing team to deliver scroll-stopping designs on tight timelines.",
    tags: ["Social Media Design", "Brand Collateral", "Canva", "Figma", "Campaign Creatives"],
  },
  {
    id: "freelance",
    icon: "FL",
    badge: "Freelance",
    role: "Brand & Packaging Designer",
    company: "Self-Employed",
    details: "5+ years · 2019 - Present",
    description: "Partnered with 30+ clients across food, beauty, and lifestyle to create brands people love — from first-logo startups to packaging rebrands for established names.",
    tags: ["Branding", "Packaging", "Print", "UI/UX", "Illustration"],
  }
];

export function Experience() {
  return (
    <section id="experience" className="relative border-t border-border py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col items-center text-center">
          <SectionLabel>Work History</SectionLabel>
          <h2 className="mt-6 font-display text-5xl leading-[1.05] sm:text-6xl">
            My <AnimatedText text="Experience" accentFrom={0} />
          </h2>
        </Reveal>

        <div className="relative mt-20 mx-auto max-w-5xl">
          {/* Central Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 origin-top bg-border hidden md:block"
          />

          <div className="space-y-12 md:space-y-0">
            {EXPERIENCES.map((exp, i) => {
              const isEven = i % 2 === 0;
              return (
                <div key={exp.id} className="relative flex flex-col md:flex-row items-center justify-between md:mb-12 last:mb-0">
                  {/* Timeline Dot (Hidden on mobile) */}
                  <div className="absolute left-1/2 top-14 -translate-x-1/2 z-10 hidden md:block">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.2, type: "spring" }}
                      className="h-3 w-3 rounded-full bg-primary ring-4 ring-background" 
                    />
                  </div>

                  {/* Left Side */}
                  <div className={`w-full md:w-1/2 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:order-last md:text-left'} flex flex-col ${isEven ? 'md:items-end' : 'md:items-start'} items-start text-left mb-6 md:mb-0`}>
                    <Reveal delay={i * 0.15}>
                      <motion.div
                        whileHover="hover"
                        variants={{ hover: { y: -5 } }}
                        transition={{ type: "spring", stiffness: 240, damping: 18 }}
                        className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-soft)] w-full text-left"
                      >
                        <motion.span
                          variants={{ hover: { scale: 25, opacity: 1 } }}
                          initial={{ scale: 0, opacity: 0.9 }}
                          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute -right-6 -top-6 z-0 h-16 w-16 rounded-full bg-secondary"
                        />
                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-6">
                             <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-primary text-primary-foreground font-display text-xl">
                               {exp.icon}
                             </div>
                             <span className="rounded-full bg-background px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground border border-border">
                               {exp.badge}
                             </span>
                          </div>
                          
                          <h3 className="font-display text-3xl">{exp.role}</h3>
                          <div className="mt-2 font-sans text-sm font-medium text-primary">
                            {exp.company}
                          </div>
                          <div className="mt-2 flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-wider text-muted-foreground group-hover:text-foreground/70 transition-colors">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                            {exp.details.split('·')[0].trim()}
                            <span className="w-1 h-1 rounded-full bg-border mx-1" />
                            {exp.details.split('·')[1]?.trim()}
                            {exp.details.includes('Remote') && (
                              <>
                                <span className="w-1 h-1 rounded-full bg-border mx-1" />
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                                Remote
                              </>
                            )}
                          </div>

                          <p className="mt-6 font-sans text-sm leading-relaxed text-muted-foreground group-hover:text-foreground/80 transition-colors">
                            {exp.description}
                          </p>

                          <div className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
                            {exp.tags.map(tag => (
                              <span key={tag} className="rounded-full border border-border bg-background px-4 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground group-hover:border-primary/20 transition-colors">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </Reveal>
                  </div>

                  {/* Empty Right/Left Side for spacing */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
