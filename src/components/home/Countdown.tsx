import { motion } from "framer-motion";
import { useCountdown } from "../../hooks/useCountdown";

interface CountdownProps {
  size?: "sm" | "lg";
  variant?: "glass" | "minimal";
}

const labels = ["Days", "Hours", "Minutes", "Seconds"];

/**
 * Live wedding countdown with flip-card-style digit reveals.
 */
export default function Countdown({ size = "lg", variant = "glass" }: CountdownProps) {
  const { days, hours, minutes, seconds, isComplete } = useCountdown();

  const pad = (n: number) => n.toString().padStart(2, "0").split("");
  const values = [days, hours, minutes, seconds];

  if (isComplete) {
    return (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-display text-xl uppercase tracking-[0.4em] text-burgundy-600"
      >
        We are now married · thank you for celebrating with us
      </motion.p>
    );
  }

  const isSmall = size === "sm";
  const cell =
    variant === "minimal"
      ? "border-champagne-500/30 text-elegantblack-800 bg-ivory-50/70"
      : "border-champagne-500/40 text-champagne-100 bg-burgundy-800/65 backdrop-blur-md";

  return (
    <div className="grid w-full grid-cols-4 gap-1.5 sm:w-auto sm:gap-5">
      {values.map((v, i) => {
        const digits = pad(v);
        return (
          <div key={i} className="text-center">
            <div
              className={`glass relative flex items-center justify-center overflow-hidden rounded-2xl border ${cell} ${
                isSmall
                  ? "h-12 w-12 sm:h-20 sm:w-20"
                  : "h-14 w-14 sm:h-28 sm:w-28"
              }`}
              style={{
                boxShadow:
                  variant === "glass"
                    ? "0 16px 50px -16px rgba(77,18,35,0.6), inset 0 1px 0 rgba(245,230,200,0.15)"
                    : undefined,
              }}
            >
              <div className="absolute inset-x-0 top-1/2 h-px bg-current opacity-10" />
              <span
                className={`flex ${isSmall ? "gap-0.5" : "gap-1"} font-serif tabular-nums ${
                  isSmall ? "text-lg sm:text-2xl" : "text-2xl sm:text-5xl"
                }`}
              >
                {digits.map((d, j) => (
                  <motion.span
                    key={`${i}-${j}-${d}-${v}`}
                    initial={{ y: "60%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut", delay: j * 0.05 }}
                    className="inline-block"
                  >
                    {d}
                  </motion.span>
                ))}
              </span>
            </div>
            <p
              className={`mt-2 font-display uppercase tracking-[0.15em] sm:mt-3 sm:tracking-[0.2em] ${
                isSmall ? "text-[9px]" : "text-[10px]"
              } ${variant === "minimal" ? "text-burgundy-600" : "text-champagne-200"}`}
            >
              {labels[i]}
            </p>
          </div>
        );
      })}
    </div>
  );
}
