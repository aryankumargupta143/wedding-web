import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "../../utils/cn";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

/**
 * Cinematic full-width page hero for inner pages. Uses a parallax
 * background image, an animated ornament, and graceful text reveals.
 */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image = "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=2400&q=80",
  align = "center",
  theme = "dark",
  className,
}: PageHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const isLight = theme === "light";
  const textColor = isLight ? "text-elegantblack-800" : "text-champagne-100";
  const eyebrowColor = isLight ? "text-burgundy-600" : "text-champagne-300";

  return (
    <section
      ref={ref}
      className={cn("relative isolate flex min-h-[78vh] items-center overflow-hidden", className)}
    >
      <motion.div aria-hidden style={{ y }} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-elegantblack-900/55 via-elegantblack-900/40 to-elegantblack-900/85" />

      <motion.div
        style={{ opacity }}
        className={cn(
          "relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-12",
          align === "left" ? "text-left" : "text-center"
        )}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.7 }}
          className={cn(
            "mb-6 flex items-center gap-4",
            align === "center" ? "justify-center" : "justify-start"
          )}
        >
          <span className="hidden h-px w-12 bg-champagne-300/60 sm:block" />
          <p className={cn("font-display text-[10px] uppercase tracking-[0.3em] sm:text-[11px] sm:tracking-[0.5em]", eyebrowColor)}>
            {eyebrow}
          </p>
          <span className="hidden h-px w-12 bg-champagne-300/60 sm:block" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className={cn(
            "font-romantic leading-[0.95] text-gradient-gold",
            align === "center"
              ? "text-5xl sm:text-7xl md:text-9xl"
              : "text-4xl sm:text-6xl md:text-8xl",
            textColor
          )}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7, duration: 0.8 }}
            className={cn(
              "mx-auto mt-6 max-w-2xl font-display text-base italic leading-relaxed md:text-lg",
              isLight ? "text-elegantblack-700" : "text-champagne-100/80"
            )}
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
