import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "@/data/portfolio";

/** One-time greeting curtain shown on first paint: "Hi, I am Muhammad Adnan". */
export function IntroOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = window.setTimeout(() => setVisible(false), reduced ? 300 : 2200);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timeout);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!visible) document.body.style.overflow = "";
  }, [visible]);

  const words = profile.greeting.split(" ");

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[120] grid place-items-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 hero-glow" />
          <div className="relative px-6 text-center">
            <h2 className="font-display text-3xl font-semibold sm:text-5xl">
              {words.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  className={index >= 3 ? "inline-block text-gradient" : "inline-block"}
                  initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.6,
                    delay: 0.12 * index,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}
                  {index < words.length - 1 ? "\u00A0" : null}
                </motion.span>
              ))}
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, delay: 0.4, ease: "easeInOut" }}
              className="rule-gradient mx-auto mt-6 h-px w-56 origin-left"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="mt-4 font-mono text-[11px] tracking-[0.3em] text-muted-foreground uppercase"
            >
              {profile.roles[0]} • {profile.roles[1]}
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
