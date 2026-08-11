import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export function Preloader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPct((p) => {
        if (p >= 100) {
          clearInterval(id);
          setTimeout(() => setDone(true), 350);
          return 100;
        }
        return Math.min(100, p + Math.ceil(Math.random() * 9));
      });
    }, 45);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl text-foreground"
          >
            Harshita<span className="text-primary">.</span>
          </motion.div>
          <div className="mt-3 font-sans text-[10px] font-medium uppercase tracking-[0.45em] text-muted-foreground">
            Graphic &amp; Visual Designer
          </div>
          <div className="mt-6 h-px w-56 overflow-hidden bg-border">
            <div
              className="h-full bg-primary transition-[width] duration-150"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-4 font-sans text-xs text-muted-foreground">{pct}%</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}