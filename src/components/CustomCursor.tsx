import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useFinePointer } from "@/hooks/useFinePointer";

const INTERACTIVE = 'a, button, [role="button"], input, textarea, [data-cursor="hover"]';

/** Premium trailing cursor. Automatically disabled on touch / reduced-motion. */
export function CustomCursor() {
  const enabled = useFinePointer();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 });
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("no-native-cursor");

    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = (event.target as HTMLElement | null)?.closest(INTERACTIVE) as
        | HTMLElement
        | null;
      setHovering(Boolean(target));
      setLabel(target?.dataset["cursorLabel"] ?? null);
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      document.documentElement.classList.remove("no-native-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            width: hovering ? 420 : 320,
            height: hovering ? 420 : 320,
            opacity: hovering ? 0.5 : 0.32,
          }}
          transition={{ type: "spring", stiffness: 90, damping: 24 }}
          className="rounded-full bg-primary/25 blur-[80px]"
        />
      </motion.div>

      <motion.div
        style={{ x, y }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
      >
        <motion.span
          animate={{ scale: hovering ? 0 : pressed ? 0.6 : 1 }}
          transition={{ duration: 0.2 }}
          className="block size-1.5 rounded-full bg-primary shadow-[0_0_12px_2px_var(--color-primary)]"
        />
      </motion.div>


      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            width: hovering ? (label ? 84 : 46) : 28,
            height: hovering ? (label ? 84 : 46) : 28,
            opacity: hovering ? 1 : 0.55,
            scale: pressed ? 0.88 : 1,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="flex items-center justify-center rounded-full border border-primary/70 bg-primary/10"
        >
          {label ? (
            <span className="font-mono text-[10px] tracking-widest text-primary uppercase">
              {label}
            </span>
          ) : null}
        </motion.div>
      </motion.div>
    </div>
  );
}
