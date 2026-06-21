import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { COUPLE } from "../../utils/site";

/**
 * Luxury animated loader featuring interlocking wedding rings
 * and an elegant monogram reveal.
 */
export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 2200;

    const tick = (now: number) => {
      const elapsed = now - start;
      const next = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(next);
      if (elapsed < duration) {
        frame = requestAnimationFrame(tick);
      } else {
        setIsComplete(true);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-gradient-to-br from-ivory-100 via-beige-100 to-champagne-300"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
        >
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 22 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-px w-px rounded-full bg-champagne-500"
                style={{
                  left: `${(i * 73009) % 100}%`,
                  top: `${(i * 3919) % 100}%`,
                  boxShadow: "0 0 12px 2px rgba(217,184,122,0.6)",
                }}
                animate={{
                  opacity: [0.2, 0.8, 0.2],
                  scale: [0.6, 1.4, 0.6],
                }}
                transition={{
                  duration: 3 + (i % 4),
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
              />
            ))}
          </div>

          <div className="relative flex flex-col items-center gap-8 px-6 text-center">
            {/* Interlocking rings */}
            <div className="relative flex h-40 w-40 items-center justify-center">
              <motion.span
                className="absolute h-28 w-28 rounded-full border-[2px] border-champagne-600/80"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 26,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  maskImage:
                    "linear-gradient(110deg, transparent 49%, black 51%)",
                  WebkitMaskImage:
                    "linear-gradient(110deg, transparent 49%, black 51%)",
                }}
              />
              <motion.span
                className="absolute h-28 w-28 rounded-full border-[2px] border-rosegold-500/80"
                animate={{ rotate: -360 }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  maskImage:
                    "linear-gradient(-110deg, transparent 49%, black 51%)",
                  WebkitMaskImage:
                    "linear-gradient(-110deg, transparent 49%, black 51%)",
                }}
              />
              <motion.div
                className="relative flex h-20 w-20 items-center justify-center rounded-full bg-burgundy-700 text-champagne-300"
                style={{
                  boxShadow:
                    "0 0 0 2px rgba(217,184,122,0.35), inset 0 0 30px rgba(0,0,0,0.4)",
                }}
                animate={{
                  boxShadow: [
                    "0 0 0 2px rgba(217,184,122,0.35), inset 0 0 30px rgba(0,0,0,0.4)",
                    "0 0 0 4px rgba(217,184,122,0.55), inset 0 0 50px rgba(168,93,73,0.5)",
                    "0 0 0 2px rgba(217,184,122,0.35), inset 0 0 30px rgba(0,0,0,0.4)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span className="font-romantic text-3xl text-champagne-300">
                  {COUPLE.monogram.split(" & ")[0]}
                </span>
                <span className="absolute -right-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-champagne-400" />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="space-y-3"
            >
              <p className="font-display text-sm uppercase tracking-[0.4em] text-burgundy-600">
                A Royal Celebration
              </p>
              <h1 className="font-romantic text-5xl text-burgundy-700 md:text-6xl">
                {COUPLE.monogram}
              </h1>
              <p className="font-display text-xs uppercase tracking-[0.5em] text-elegantblack-700">
                Ashu &nbsp;·&nbsp; Nibhi
              </p>
            </motion.div>

            {/* Progress */}
            <div className="mt-2 w-56">
              <div className="h-px w-full overflow-hidden bg-elegantblack-700/15">
                <motion.div
                  className="h-px bg-gradient-to-r from-champagne-600 via-rosegold-400 to-burgundy-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-3 font-display text-[11px] uppercase tracking-[0.4em] text-elegantblack-700/70">
                {progress < 100 ? "Preparing the celebration" : "Welcome"}
                <span className="ml-2 text-burgundy-600">{progress}%</span>
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
