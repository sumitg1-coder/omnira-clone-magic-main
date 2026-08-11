import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Magnetic } from "./primitives";

const WORDS = ["branding", "packaging", "layouts", "stories"];

export function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Work", "/work"],
    ["Skills", "/#skills"],
    ["About", "/#about"],
    ["Experience", "/#experience"],
  ] as const;

  // Close on route change / scroll
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, [open]);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        {/* Logo */}
        <a href="/" className="font-display text-xl sm:text-2xl tracking-tight shrink-0">
          Harshita<span className="text-primary">.</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden gap-6 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-muted-foreground md:flex">
          {links.map(([label, href]) => (
            <motion.a
              key={href}
              href={href}
              whileHover={{ y: -2 }}
              className="relative transition-colors hover:text-primary after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
            >
              {label}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* CTA — hidden on very small screens to avoid crowding */}
          <Magnetic className="hidden sm:inline-block">
            <a
              href="/#contact"
              className="inline-block rounded-full border border-primary px-4 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:px-5 sm:text-[11px]"
            >
              Let's talk
            </a>
          </Magnetic>

          {/* Hamburger — mobile only */}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col px-4 py-4">
              {links.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="border-b border-border/40 py-3 font-sans text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground last:border-0 hover:text-primary"
                >
                  {label}
                </a>
              ))}
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-block rounded-full bg-primary px-6 py-3 text-center font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-primary-foreground"
              >
                Let's talk
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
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

      <motion.div
        style={{ opacity }}
        className="relative mx-auto w-full max-w-7xl px-4 pb-12 pt-24 sm:px-6 sm:pt-28 md:pt-32"
      >
        {/* Two-column layout: stacks on mobile, side-by-side from md */}
        <div className="flex flex-col-reverse items-center gap-8 md:flex-row md:items-center md:gap-12 lg:gap-20">

          {/* ── Left: text ── */}
          <div className="w-full md:w-1/2 flex flex-col items-center text-center md:items-start md:text-left">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-sans text-[10px] font-medium uppercase tracking-[0.4em] text-primary sm:text-[11px]"
            >
              Graphic &amp; Visual Designer
            </motion.div>

            <h1 className="mt-4 font-display text-[2.6rem] leading-[0.95] tracking-tight sm:mt-5 sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
              {"Design that".split(" ").map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40, rotate: 4 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ duration: 0.9, delay: 0.4 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  className="mr-2 inline-block sm:mr-3"
                >
                  {word}
                </motion.span>
              ))}
              <br />
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="mr-2 inline-block sm:mr-3"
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
              className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground sm:max-w-md sm:text-base md:mt-6"
            >
              Creative and detail-oriented graphic designer focused on branding, packaging and
              visual storytelling — building concepts from first idea to final presentation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start sm:gap-4"
            >
              <Magnetic>
                <a
                  href="/work"
                  className="inline-block rounded-full bg-primary px-6 py-3 font-sans text-[10px] font-medium uppercase tracking-[0.25em] text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5 sm:px-8 sm:py-3.5 sm:text-[11px]"
                >
                  View projects
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="/#contact"
                  className="inline-block rounded-full border border-border bg-card px-6 py-3 font-sans text-[10px] font-medium uppercase tracking-[0.25em] text-foreground transition-colors hover:border-primary hover:text-primary sm:px-8 sm:py-3.5 sm:text-[11px]"
                >
                  Get in touch
                </a>
              </Magnetic>
            </motion.div>

            <div className="mt-10 flex w-full items-end justify-between border-t border-border pt-5 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground sm:mt-14">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2 shrink-0">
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

          {/* ── Right: image — no box/border, organic shape ── */}
          <div className="w-full flex justify-center md:w-1/2 md:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[72vw] max-w-[320px] sm:w-[52vw] sm:max-w-sm md:w-full md:max-w-[400px] lg:max-w-[460px]"
            >
              {/* Soft glow behind image */}
              <div className="absolute inset-0 -z-10 translate-y-4 scale-95 rounded-[2.5rem] bg-primary/20 blur-3xl" />
              {/* Image — rounded organic shape, no border box */}
              <div className="overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]">
                <img
                  src="/hero.png"
                  alt="Harshita — Visual & Graphic Designer"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>
              {/* Floating name badge */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-border/60 bg-background/90 px-4 py-3 shadow-lg backdrop-blur-md sm:-bottom-5 sm:left-6 sm:right-6 sm:px-5"
              >
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-foreground sm:text-[11px]">
                  Harshita · Designer
                </span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-primary sm:text-[11px]">
                  Behance ↗
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function Banner() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl text-foreground sm:text-4xl sm:text-5xl lg:text-6xl">
          Ready to elevate your{" "}
          <span className="text-primary italic">client's brand?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl font-sans text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-base">
          Let's work together to create something beautiful — branding, visual design, or
          interactive experiences.
        </p>
        <div className="mt-8 sm:mt-10">
          <Magnetic>
            <a
              href="/#contact"
              className="inline-block rounded-full bg-primary px-7 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5"
            >
              Start a project
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
