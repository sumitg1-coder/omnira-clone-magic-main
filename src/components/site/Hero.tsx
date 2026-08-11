import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { Magnetic } from "./primitives";

const WORDS = ["branding", "packaging", "layouts", "stories"];

export function Nav() {
  const links = [
    ["Work", "/work"],
    ["Skills", "/#skills"],
    ["About", "/#about"],
    ["Experience", "/#experience"],
  ] as const;
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="/" className="font-display text-2xl tracking-tight">
          Harshita<span className="text-primary">.</span>
        </a>
        <nav className="hidden gap-8 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-muted-foreground md:flex">
          {links.map(([label, href]) => (
            <motion.a
              key={href}
              href={href}
              whileHover={{ y: -3 }}
              className="relative transition-colors hover:text-primary after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
            >
              {label}
            </motion.a>
          ))}
        </nav>
        <Magnetic>
          <a
            href="/#contact"
            className="inline-block rounded-full border border-primary px-5 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Let's talk
          </a>
        </Magnetic>
      </div>
    </motion.header>
  );
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />

      <motion.div style={{ opacity }} className="relative mx-auto w-full max-w-7xl px-6 pt-32 pb-16 flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Side: Text content */}
        <div className="w-full md:w-1/2 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-sans text-[11px] font-medium uppercase tracking-[0.45em] text-primary"
          >
            Graphic &amp; Visual Designer
          </motion.div>

          <h1 className="mt-6 font-display text-6xl leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            {"Design that".split(" ").map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 40, rotate: 4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.9, delay: 0.4 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                className="mr-3 lg:mr-4 inline-block"
              >
                {word}
              </motion.span>
            ))}
            <br />
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mr-3 lg:mr-4 inline-block"
            >
              speaks in
            </motion.span>
            <span className="relative inline-block h-[1em] overflow-hidden align-bottom">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={WORDS[index]}
                  initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="shimmer-text inline-block italic"
                >
                  {WORDS[index]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 max-w-lg font-sans text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            Creative and detail-oriented graphic designer focused on branding, packaging and visual
            storytelling — building concepts from first idea to final presentation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="/work"
                className="inline-block rounded-full bg-primary px-8 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5"
              >
                View projects
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/#contact"
                className="inline-block rounded-full border border-border bg-card px-8 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Get in touch
              </a>
            </Magnetic>
          </motion.div>

          <div className="mt-16 flex items-end justify-between border-t border-border pt-6 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground w-full">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Open to design roles
            </div>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="hidden sm:block"
            >
              Scroll ↓
            </motion.div>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end order-first md:order-last mb-12 md:mb-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[2.5rem] border border-border/80 bg-card p-3 shadow-2xl max-w-sm sm:max-w-md w-full"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem]">
              <img 
                src="/hero.png" 
                alt="Harshita - Visual & Graphic Designer" 
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2rem]" />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export function Banner() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-card py-20">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6">
          Ready to elevate your <span className="text-primary italic">client's brand?</span>
        </h2>
        <p className="mx-auto max-w-2xl font-sans text-sm sm:text-base text-muted-foreground mb-10">
          Let's work together to create something beautiful. Whether it's branding, visual design, or interactive experiences.
        </p>
        <Magnetic>
          <a
            href="/#contact"
            className="inline-block rounded-full bg-primary px-8 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5"
          >
            Start a project
          </a>
        </Magnetic>
      </div>
    </section>
  );
}