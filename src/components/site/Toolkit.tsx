import { motion } from "motion/react";
import { Reveal, TiltCard, Counter, AnimatedText, SectionLabel } from "./primitives";

const TOOLKIT = [
  { num: "01", title: "Adobe Creative Suite", desc: "Photoshop, Illustrator, InDesign, Adobe Express." },
  { num: "02", title: "Branding & packaging", desc: "Identity systems that hold up on shelf and on screen." },
  { num: "03", title: "Social media creatives", desc: "Scroll-stopping visuals built for feeds and stories." },
  { num: "04", title: "Typography & colour", desc: "Type scales and palettes with intentional contrast." },
  { num: "05", title: "Visual design & layout", desc: "Grids and composition that guide the eye." },
  { num: "06", title: "Mockups & presentation", desc: "Concepts presented in believable real-world scenes." },
];

const STATS = [
  { value: "5+", label: "Signature Projects" },
  { value: "6", label: "Core Design Tools" },
  { value: "∞", label: "Ideas in Progress" },
];

export function Toolkit() {
  return (
    <section id="skills" className="relative overflow-hidden bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">

        {/* Header */}
        <Reveal>
          <SectionLabel>Technical skills</SectionLabel>
          <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight sm:mt-6 sm:text-[56px]">
            The toolkit behind <AnimatedText text="the work" accentFrom={0} />
          </h2>
        </Reveal>

        {/* Cards grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {TOOLKIT.map((tool, i) => (
            <Reveal key={tool.num} delay={i * 0.08}>
              <TiltCard>
                <div className="flex h-full min-h-[180px] flex-col rounded-2xl border border-border/40 bg-card p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-colors hover:border-primary/20 sm:min-h-[220px] sm:rounded-[2rem] sm:p-8 lg:p-10">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary sm:text-[11px]">
                    {tool.num}
                  </div>
                  <h3 className="mt-5 font-display text-xl leading-snug text-foreground sm:mt-6 sm:text-[22px]">
                    {tool.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {tool.desc}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Divider */}
        <div className="my-16 h-px w-full bg-border/60 sm:my-20" />

        {/* Stats */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
          {STATS.map((stat, i) => {
            const isCounter = stat.value !== "∞";
            const toValue = isCounter ? parseInt(stat.value) : 0;
            const hasPlus = stat.value.includes("+");
            return (
              <Reveal key={stat.label} delay={0.2 + i * 0.1}>
                <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                  <div className="font-display text-6xl leading-none text-primary sm:text-7xl lg:text-[90px]">
                    {isCounter ? (
                      <Counter to={toValue} suffix={hasPlus ? "+" : ""} />
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="mt-4 font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground sm:text-[11px]">
                    {stat.label}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
