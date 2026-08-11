import { motion, useInView, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-primary"
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="h-px w-8 origin-left bg-primary"
      />
      {children}
    </motion.div>
  );
}

/** Character-by-character reveal for headlines. */
export function AnimatedText({
  text,
  className,
  delay = 0,
  accentFrom,
}: {
  text: string;
  className?: string;
  delay?: number;
  accentFrom?: number;
}) {
  const words = text.split(" ");
  let charIndex = -1;
  return (
    <span className={className}>
      {words.map((word, w) => (
        <span key={`${word}-${w}`} className="mr-[0.25em] inline-block whitespace-nowrap">
          {word.split("").map((char, c) => {
            charIndex += 1;
            const isAccent = accentFrom !== undefined && w >= accentFrom;
            return (
              <motion.span
                key={`${char}-${c}`}
                initial={{ opacity: 0, y: "0.6em", rotateX: -80 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.7,
                  delay: delay + charIndex * 0.025,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block ${isAccent ? "italic text-primary" : ""}`}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

/** Cursor-attracted wrapper for buttons and links. */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });

  return (
    <motion.span
      ref={ref}
      style={{ x, y }}
      className={`inline-block ${className ?? ""}`}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** 3D tilt card that follows the pointer. */
export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const rotateX = useTransform(my, [-0.5, 0.5], ["9deg", "-9deg"]);
  const rotateY = useTransform(mx, [-0.5, 0.5], ["-9deg", "9deg"]);

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Soft floating colour blobs used as section backdrops. */
export function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="float-slow absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="float-slower absolute -right-16 top-1/3 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />
      <div className="float-slow absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-secondary blur-3xl" />
    </div>
  );
}

export function Counter({
  to,
  suffix = "",
  duration = 1600,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-border py-6">
      <div className="marquee-track flex w-max gap-12">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-display text-3xl text-foreground/70"
          >
            {item}
            <span className="spin-slow text-primary">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}