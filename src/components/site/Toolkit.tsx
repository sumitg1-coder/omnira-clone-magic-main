import { motion } from "motion/react";
import { Reveal, TiltCard, Counter, AnimatedText } from "./primitives";

const TOOLKIT = [
  {
    num: "01",
    title: "Adobe Creative Suite",
    desc: "Photoshop, Illustrator, InDesign, Adobe Express."
  },
  {
    num: "02",
    title: "Branding & packaging",
    desc: "Identity systems that hold up on shelf and on screen."
  },
  {
    num: "03",
    title: "Social media creatives",
    desc: "Scroll-stopping visuals built for feeds and stories."
  },
  {
    num: "04",
    title: "Typography & colour",
    desc: "Type scales and palettes with intentional contrast."
  },
  {
    num: "05",
    title: "Visual design & layout",
    desc: "Grids and composition that guide the eye."
  },
  {
    num: "06",
    title: "Mockups & presentation",
    desc: "Concepts presented in believable real-world scenes."
  }
];

const STATS = [
  { value: "4+", label: "SIGNATURE PROJECTS" },
  { value: "6", label: "CORE DESIGN TOOLS" },
  { value: "∞", label: "IDEAS IN PROGRESS" }
];

export function Toolkit() {
  return (
    <section id="skills" className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        
        {/* Header */}
        <Reveal>
          <h2 className="font-display text-4xl md:text-[56px] leading-tight text-foreground mb-16 tracking-tight">
            The toolkit behind <AnimatedText text="the work" accentFrom={0} />
          </h2>
        </Reveal>

        {/* Grid of Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {TOOLKIT.map((tool, i) => (
            <Reveal key={tool.num} delay={i * 0.1}>
              <TiltCard>
                <div 
                  className="bg-card rounded-[2rem] p-8 md:p-10 h-full min-h-[220px] flex flex-col border border-border/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-colors hover:border-primary/20"
                >
                   <div className="text-primary text-[11px] font-bold tracking-[0.2em] mb-8">
                     {tool.num}
                   </div>
                   <h3 className="font-display text-[22px] text-foreground mb-3 leading-snug">{tool.title}</h3>
                   <p className="font-sans text-[15px] text-muted-foreground leading-relaxed">
                     {tool.desc}
                   </p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-border/60 mb-20" />

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 md:gap-6">
          {STATS.map((stat, i) => {
            const isCounter = stat.value !== "∞";
            const toValue = isCounter ? parseInt(stat.value) : 0;
            const hasPlus = stat.value.includes("+");

            return (
              <Reveal key={stat.label} delay={0.2 + (i * 0.1)}>
                 <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                    <div className="font-display text-7xl md:text-[90px] leading-none text-primary font-normal mb-6">
                      {isCounter ? (
                        <Counter to={toValue} suffix={hasPlus ? "+" : ""} />
                      ) : (
                        stat.value
                      )}
                    </div>
                    <div className="font-sans text-[10px] md:text-[11px] uppercase tracking-[0.25em] font-bold text-muted-foreground">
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
