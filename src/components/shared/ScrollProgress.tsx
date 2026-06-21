import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Luxury vertical scroll progress indicator on the right edge of the viewport.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed right-4 top-0 z-[90] hidden h-screen w-px bg-elegantblack-700/10 md:block"
    >
      <motion.div
        className="h-full w-px origin-top bg-gradient-to-b from-champagne-500 via-rosegold-400 to-burgundy-600"
        style={{ scaleY }}
      />
    </motion.div>
  );
}
