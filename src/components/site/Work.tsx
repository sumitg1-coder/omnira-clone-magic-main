import { motion } from "motion/react";
import { Flag, BarChart, Package, Rocket } from "lucide-react";
import { AnimatedText, Counter, Reveal, SectionLabel } from "./primitives";
import { Link } from "@tanstack/react-router";
import { projects } from "@/data/projects";

const SKILLS = [
  { title: "Adobe Creative Suite", copy: "Photoshop, Illustrator, InDesign, Adobe Express." },
  { title: "Branding & packaging", copy: "Identity systems that hold up on shelf and on screen." },
  { title: "Social media creatives", copy: "Scroll-stopping visuals built for feeds and stories." },
  { title: "Typography & colour", copy: "Type scales and palettes with intentional contrast." },
  { title: "Visual design & layout", copy: "Grids and composition that guide the eye." },
  { title: "Mockups & presentation", copy: "Concepts presented in believable real-world scenes." },
];

export function Work() {
  return (
    <section id="work" className="relative overflow-hidden border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionLabel>Selected projects</SectionLabel>
        </Reveal>
        <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] sm:mt-6 sm:text-5xl lg:text-6xl">
          <AnimatedText text="Concepts carried all the way to shelf" accentFrom={4} />
        </h2>
        <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-muted-foreground sm:mt-5">
          Five projects across social media, packaging, real estate and product design.
        </p>

        {/* Cards grid — single col mobile, 2-col from lg */}
        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-8 lg:grid-cols-2">
          {projects.slice(0, 4).map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <Link
                to="/work/$projectId"
                params={{ projectId: p.id }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-shadow hover:shadow-xl sm:rounded-[2rem]"
              >
                {/* Image — fixed aspect ratio, full width always */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted sm:aspect-[4/3]">
                  <img
                    src={p.cover}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/8" />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-7 lg:p-8">
                  <div>
                    <div className="flex items-center justify-between font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      <span className="text-primary">0{i + 1} / {p.tags?.[0] || p.category[0]}</span>
                      <span>{p.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl leading-tight sm:mt-4 sm:text-3xl">
                      {p.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-muted-foreground sm:mt-3 sm:text-[13px]">
                      {p.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between sm:mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {(p.tags ?? []).slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border px-2.5 py-1 font-sans text-[9px] font-medium uppercase tracking-[0.15em] text-muted-foreground sm:text-[10px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-primary group-hover:text-primary sm:h-10 sm:w-10">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* View all link */}
        <Reveal delay={0.1}>
          <div className="mt-8 text-center sm:mt-10">
            <Link
              to="/work/"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              View all projects
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="skills" className="relative border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionLabel>Technical skills</SectionLabel>
        </Reveal>
        <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] sm:mt-6 sm:text-5xl lg:text-6xl">
          <AnimatedText text="The toolkit behind the work" accentFrom={3} />
        </h2>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {SKILLS.map((skill, i) => (
            <Reveal key={skill.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6, rotate: i % 2 ? -1 : 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="paper-card h-full rounded-2xl p-6 sm:rounded-3xl sm:p-8"
              >
                <div className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-primary">
                  0{i + 1}
                </div>
                <h3 className="mt-4 font-display text-xl sm:mt-6 sm:text-2xl">{skill.title}</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground sm:mt-3">
                  {skill.copy}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-border pt-10 sm:mt-16 sm:grid-cols-3 sm:gap-10 sm:pt-12">
          {[
            { value: <Counter to={5} suffix="+" />, label: "Signature projects" },
            { value: <Counter to={6} />, label: "Core design tools" },
            { value: <span>∞</span>, label: "Ideas in progress" },
          ].map((stat, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="font-display text-6xl text-primary sm:text-7xl">{stat.value}</div>
              <div className="mt-2 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground sm:mt-3 sm:text-[11px]">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const HOW_I_WORK = [
  { step: 1, title: "Idea", description: "Understand the brand, audience and the feeling the design has to carry.", icon: Flag },
  { step: 2, title: "Direction", description: "Explore colour, typography and composition until one route clearly wins.", icon: BarChart },
  { step: 3, title: "Craft", description: "Build the artwork with careful spacing, hierarchy and print-ready detail.", icon: Package },
  { step: 4, title: "Presentation", description: "Place the design in realistic mockups so it can be judged in the real world.", icon: Rocket },
];

export function HowIWork() {
  return (
    <section className="relative overflow-hidden border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionLabel>How I Work</SectionLabel>
        </Reveal>
        <h2 className="mt-5 max-w-2xl font-display text-4xl leading-[1.05] sm:mt-6 sm:text-5xl lg:text-6xl">
          <AnimatedText text="From first sketch to final mockup" accentFrom={3} />
        </h2>

        {/* Steps — responsive grid */}
        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {HOW_I_WORK.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 240, damping: 18 }}
                  className="group h-full rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:rounded-3xl sm:p-8"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary transition-transform duration-500 group-hover:rotate-12 sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 text-primary sm:h-6 sm:w-6" strokeWidth={2} />
                  </div>
                  <div className="mt-5 font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-primary sm:mt-6">
                    0{item.step}
                  </div>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl">{item.title}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
