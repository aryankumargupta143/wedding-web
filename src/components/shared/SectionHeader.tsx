import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "../../utils/cn";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

/**
 * Reusable cinematic section heading with animated eyebrow + title.
 */
export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  theme = "light",
  className,
}: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  const textColor = theme === "dark" ? "text-champagne-100" : "text-elegantblack-800";
  const eyebrowColor = theme === "dark" ? "text-champagne-300" : "text-burgundy-600";
  const subtitleColor = theme === "dark" ? "text-champagne-100/70" : "text-elegantblack-700/70";

  return (
    <div
      ref={ref}
      className={cn(
        "relative",
        align === "center" ? "mx-auto max-w-3xl text-center" : "text-left",
        className
      )}
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className={cn(
          "font-display text-[10px] uppercase tracking-[0.3em] sm:text-[11px] sm:tracking-[0.5em]",
          eyebrowColor
        )}
      >
        {eyebrow}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
        className={cn(
          "mt-3 font-romantic leading-[0.95] text-gradient-gold",
          align === "center"
            ? "text-4xl sm:text-6xl md:text-8xl"
            : "text-3xl sm:text-5xl md:text-7xl",
          textColor
        )}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className={cn(
            "mx-auto mt-6 max-w-2xl font-display text-base italic leading-relaxed md:text-lg",
            subtitleColor
          )}
        >
          {subtitle}
        </motion.p>
      )}

      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.1, delay: 0.4, ease: "easeOut" }}
        style={{ originX: align === "center" ? 0.5 : 0 }}
        className={cn(
          "mx-auto mt-8 h-px w-32 bg-gradient-to-r from-transparent via-current to-transparent",
          align === "center" ? "" : "ml-0",
          theme === "dark" ? "text-champagne-400/60" : "text-champagne-600/60"
        )}
      />
    </div>
  );
}
