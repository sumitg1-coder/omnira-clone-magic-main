import { motion } from "motion/react";
import { Flag, BarChart, Package, Rocket } from "lucide-react";
import { AnimatedText, Counter, Reveal, SectionLabel, TiltCard } from "./primitives";
// removed Link import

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
    <section id="work" className="relative overflow-hidden border-t border-border py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>Selected projects</SectionLabel>
        </Reveal>
        <h2 className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] sm:text-6xl">
          <AnimatedText text="Concepts carried all the way to shelf" accentFrom={4} />
        </h2>
        <p className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-muted-foreground">
          Four projects across packaging, cultural branding, print games and event collateral.
        </p>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {projects.slice(0, 4).map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <motion.a
                href={p.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                whileHover="hover"
                className="group relative h-full flex flex-col xl:flex-row overflow-hidden rounded-[2rem] bg-card border border-border shadow-[var(--shadow-soft)] cursor-pointer"
              >
                {/* Image Section */}
                <div className="relative w-full xl:w-[45%] bg-muted min-h-[260px] xl:min-h-full overflow-hidden">
                  {p.cover ? (
                    <motion.img 
                      src={p.cover} 
                      alt={p.title} 
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex h-full w-full items-center justify-center bg-muted transition-transform duration-700 group-hover:scale-105">
                       <span className="font-display text-5xl text-muted-foreground">{p.title.charAt(0)}</span>
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="relative w-full xl:w-[55%] p-8 xl:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      <span className="text-primary">0{i + 1} / {p.tags?.[0] || p.category[0]}</span>
                      <span>{p.year}</span>
                    </div>
                    <h3 className="mt-6 font-display text-3xl sm:text-4xl">
                      {p.title}
                    </h3>
                    <ul className="mt-6 space-y-3 font-sans text-xs sm:text-[13px] leading-relaxed text-muted-foreground">
                      {p.description?.split('. ').filter(Boolean).map((pt, index) => (
                        <li key={index} className="flex gap-3">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                          <span>{pt.endsWith('.') ? pt : pt + '.'}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10 flex justify-end">
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-primary group-hover:text-primary pointer-events-none"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                      </motion.button>
                  </div>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="skills" className="relative border-t border-border py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>Technical skills</SectionLabel>
        </Reveal>
        <h2 className="mt-6 max-w-2xl font-display text-5xl leading-[1.05] sm:text-6xl">
          <AnimatedText text="The toolkit behind the work" accentFrom={3} />
        </h2>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, i) => (
            <Reveal key={skill.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -8, rotate: i % 2 ? -1.2 : 1.2 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="paper-card h-full rounded-3xl p-8"
              >
                <div className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-primary">
                  0{i + 1}
                </div>
                <h3 className="mt-6 font-display text-2xl">{skill.title}</h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
                  {skill.copy}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-10 border-t border-border pt-12 sm:grid-cols-3">
          {[
            { value: <Counter to={4} suffix="+" />, label: "Signature projects" },
            { value: <Counter to={6} />, label: "Core design tools" },
            { value: <span>∞</span>, label: "Ideas in progress" },
          ].map((stat, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="font-display text-7xl text-primary">{stat.value}</div>
              <div className="mt-3 font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-muted-foreground">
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
  {
    step: 1,
    title: "Idea",
    description: "Understand the brand, audience and the feeling the design has to carry.",
  },
  {
    step: 2,
    title: "Direction",
    description: "Explore colour, typography and composition until one route clearly wins.",
  },
  {
    step: 3,
    title: "Craft",
    description: "Build the artwork with careful spacing, hierarchy and print-ready detail.",
  },
  {
    step: 4,
    title: "Presentation",
    description: "Place the design in realistic mockups so it can be judged in the real world.",
  },
];

export function HowIWork() {
  return (
    <section className="relative border-t border-border py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionLabel>How I Work</SectionLabel>
        </Reveal>
        <h2 className="mt-6 max-w-2xl font-display text-5xl leading-[1.05] sm:text-6xl">
          <AnimatedText text="From first sketch to final mockup" accentFrom={3} />
        </h2>

        {/* Desktop Wavy Flow */}
        {/* Desktop Wavy Flow */}
        <div className="hidden lg:block relative mt-32 mb-32 h-[500px] w-full max-w-6xl mx-auto">
          {/* SVG Wave */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none overflow-visible drop-shadow-[0_8px_12px_hsl(var(--primary)/0.2)]" preserveAspectRatio="none">
            <path 
              d="M -5 45 C 5 45, 5 60, 15 60 C 27.5 60, 27.5 30, 40 30 C 52.5 30, 52.5 60, 65 60 C 77.5 60, 77.5 30, 90 30 C 95 30, 100 45, 105 45" 
              fill="none" 
              className="stroke-border/60" 
              strokeWidth="1.5" 
              vectorEffect="non-scaling-stroke" 
            />
            <motion.path 
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              d="M -5 45 C 5 45, 5 60, 15 60 C 27.5 60, 27.5 30, 40 30 C 52.5 30, 52.5 60, 65 60 C 77.5 60, 77.5 30, 90 30 C 95 30, 100 45, 105 45" 
              fill="none" 
              className="stroke-primary" 
              strokeWidth="2.5" 
              vectorEffect="non-scaling-stroke" 
            />
          </svg>

          {HOW_I_WORK.map((item, i) => {
            const pos = [
              // Node 1: Trough. Text below. Push right.
              { node: { left: "15%", top: "60%" }, text: { top: "100%", left: "0%", mt: "55px" }, number: { top: "-50px", left: "10px" } },
              // Node 2: Crest. Text above. Push left.
              { node: { left: "40%", top: "30%" }, text: { bottom: "100%", left: "-100px", mb: "55px" }, number: { top: "-40px", left: "40px" } },
              // Node 3: Trough. Text below. Push left.
              { node: { left: "65%", top: "60%" }, text: { top: "100%", left: "-50px", mt: "55px" }, number: { top: "-50px", left: "20px" } },
              // Node 4: Crest. Text above. Push heavily left.
              { node: { left: "90%", top: "30%" }, text: { bottom: "100%", right: "0%", mb: "55px" }, number: { top: "-40px", right: "20px" } },
            ][i];

            return (
              <div key={item.title} className="absolute" style={{ left: pos.node.left, top: pos.node.top }}>
                
                {/* Flow Node (Hexagon) */}
                <motion.div 
                  initial={{ scale: 0, filter: "blur(10px)" }}
                  whileInView={{ scale: 1, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: 0.2 + (i * 0.3), type: "spring", stiffness: 260, damping: 20 }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center drop-shadow-[0_8px_16px_hsl(var(--primary)/0.3)] transition-transform duration-500 hover:scale-110 cursor-pointer"
                >
                  <svg width="72" height="80" viewBox="0 0 72 80" fill="currentColor" className="text-card">
                    <path d="M36 0L71.5 19.5V59.5L36 79L0.5 59.5V19.5L36 0Z" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                     {i === 0 && <Flag className="h-7 w-7 text-primary" strokeWidth={2.5} />}
                     {i === 1 && <BarChart className="h-7 w-7 text-primary" strokeWidth={2.5} />}
                     {i === 2 && <Package className="h-7 w-7 text-primary" strokeWidth={2.5} />}
                     {i === 3 && <Rocket className="h-7 w-7 text-primary" strokeWidth={2.5} />}
                  </div>
                </motion.div>

                {/* Text Container */}
                <div 
                   className="absolute w-[260px] xl:w-[300px] text-left z-10 hidden lg:block"
                   style={{ 
                     ...(pos.text.bottom ? { bottom: pos.text.bottom } : {}), 
                     ...(pos.text.top ? { top: pos.text.top } : {}), 
                     ...(pos.text.left !== undefined ? { left: pos.text.left } : {}), 
                     ...(pos.text.right !== undefined ? { right: pos.text.right } : {}), 
                     ...(pos.text.mt ? { marginTop: pos.text.mt } : {}),
                     ...(pos.text.mb ? { marginBottom: pos.text.mb } : {})
                   }}
                >
                   <div className="relative inline-block w-full">
                     {/* Huge Background Number */}
                     <div 
                       className="absolute text-[160px] leading-none font-display font-black text-muted/20 z-0 pointer-events-none select-none tracking-tighter"
                       style={{ 
                          ...(pos.number.top ? { top: pos.number.top } : {}),
                          ...(pos.number.left !== undefined ? { left: pos.number.left } : {}),
                          ...(pos.number.right !== undefined ? { right: pos.number.right } : {})
                       }}
                     >
                       {item.step}
                     </div>
                     
                     <motion.div 
                        initial={{ opacity: 0, y: pos.text.top ? 20 : -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.5 + (i * 0.3), type: "spring" }}
                        className="relative z-10"
                     >
                       <h3 className="font-display text-2xl font-bold tracking-wide text-foreground whitespace-nowrap">{item.title}</h3>
                       <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground w-64">
                          {item.description}
                       </p>
                     </motion.div>
                   </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Flow (Hidden on Desktop) */}
        <div className="flex flex-col gap-20 lg:hidden relative mt-16 px-4 max-w-md mx-auto">
          {HOW_I_WORK.map((item, i) => (
            <div key={item.title} className="group relative flex flex-col items-start">
              
              {/* Vertical Flow Line (Mobile) */}
              {i !== HOW_I_WORK.length - 1 && (
                 <motion.div 
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 + (i * 0.2) }}
                    className="absolute left-[39px] top-20 bottom-[-80px] w-[2px] bg-primary/30 origin-top z-0" 
                 />
              )}

              {/* Flow Node (Hexagon) */}
              <motion.div 
                 initial={{ scale: 0, opacity: 0, filter: "blur(10px)" }}
                 whileInView={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ delay: 0.1 + (i * 0.2), type: "spring", stiffness: 260, damping: 20 }}
                 className="relative z-20 flex items-center justify-center drop-shadow-[0_8px_16px_hsl(var(--primary)/0.3)] mb-6 transition-transform duration-500 hover:scale-110"
              >
                  <svg width="72" height="80" viewBox="0 0 72 80" fill="currentColor" className="text-card">
                    <path d="M36 0L71.5 19.5V59.5L36 79L0.5 59.5V19.5L36 0Z" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                     {i === 0 && <Flag className="h-7 w-7 text-primary" strokeWidth={2.5} />}
                     {i === 1 && <BarChart className="h-7 w-7 text-primary" strokeWidth={2.5} />}
                     {i === 2 && <Package className="h-7 w-7 text-primary" strokeWidth={2.5} />}
                     {i === 3 && <Rocket className="h-7 w-7 text-primary" strokeWidth={2.5} />}
                  </div>
              </motion.div>

              {/* Text Area */}
              <div className="relative w-full text-left pl-2 mt-2">
                 {/* Background Number */}
                 <div className="absolute -top-16 -right-4 text-[140px] leading-none font-display font-black text-muted/20 z-0 pointer-events-none select-none tracking-tighter">
                   {item.step}
                 </div>

                 <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.3 + (i * 0.2), duration: 0.5, type: "spring" }}
                    className="relative z-10"
                 >
                   <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-wide">{item.title}</h3>
                   <p className="mt-3 font-sans text-sm sm:text-base leading-relaxed text-muted-foreground">
                      {item.description}
                   </p>
                 </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}