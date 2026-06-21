import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import Countdown from "./Countdown";
import { COUPLE, VENUE, WEDDING } from "../../utils/site";

/**
 * Cinematic full-screen hero with parallax layered backgrounds,
 * floating particles, animated text reveals and a glowing CTA.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 8]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-elegantblack-900"
    >
      {/* Layer 1: Ambient gradient */}
      <motion.div
        aria-hidden
        style={{ y: y1, scale }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(168,93,73,0.35),transparent_55%),radial-gradient(circle_at_85%_25%,rgba(217,184,122,0.32),transparent_55%),radial-gradient(circle_at_55%_85%,rgba(77,18,35,0.55),transparent_50%)]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80')] bg-cover bg-center opacity-30 mix-blend-soft-light" />
      </motion.div>

      {/* Layer 2: Indian wedding silhouettes */}
      <motion.div
        aria-hidden
        style={{ y: y2 }}
        className="absolute inset-0 opacity-50"
      >
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-[url('https://images.unsplash.com/photo-1610030469983-98e550d6193c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80')] bg-cover bg-bottom mix-blend-screen opacity-40" />
      </motion.div>

      {/* Layer 3: Petals + sparkles */}
      <motion.div
        aria-hidden
        style={{ y: y3 }}
        className="absolute inset-0"
      >
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-champagne-300"
            style={{
              left: `${(i * 83) % 100}%`,
              top: `${(i * 41) % 100}%`,
              boxShadow: "0 0 16px rgba(245,230,200,0.9)",
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.6, 1],
            }}
            transition={{
              duration: 3 + (i % 5),
              repeat: Infinity,
              delay: (i % 7) * 0.4,
            }}
          />
        ))}
      </motion.div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-elegantblack-900/40 via-transparent to-elegantblack-900/85" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 text-center"
      >
        {/* Top eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.9 }}
          className="mb-8 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-champagne-300/60" />
          <p className="font-display text-[10px] uppercase tracking-[0.6em] text-champagne-200/80">
            Save the date
          </p>
          <span className="h-px w-12 bg-champagne-300/60" />
        </motion.div>

        {/* Monogram ornament */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.7, duration: 1 }}
          className="relative mb-8 flex h-28 w-28 items-center justify-center rounded-full border border-champagne-300/20 bg-burgundy-700/30 backdrop-blur-md"
          style={{ boxShadow: "0 0 60px rgba(245,230,200,0.18)" }}
        >
          <Heart size={20} className="text-champagne-200" fill="currentColor" />
          <motion.span
            className="absolute inset-0 rounded-full border border-champagne-300/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>

        {/* Eyebrow — names */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 0.7 }}
          className="font-display text-xs uppercase tracking-[0.6em] text-champagne-300 md:text-sm"
        >
          Together with their families
        </motion.p>

        {/* Couple names */}
        <div className="mt-6 flex flex-col items-center gap-4 md:flex-row md:gap-10">
          <motion.span
            initial={{ opacity: 0, x: -60, rotate: -3 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            transition={{ delay: 2.9, duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="font-romantic text-7xl leading-none text-champagne-100 md:text-9xl"
            style={{ textShadow: "0 8px 40px rgba(0,0,0,0.5)" }}
          >
            {COUPLE.groom.first}
          </motion.span>

          <motion.span
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3.1, duration: 0.6 }}
            className="font-display text-3xl text-rosegold-300 md:text-5xl"
          >
            &
          </motion.span>

          <motion.span
            initial={{ opacity: 0, x: 60, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: 2 }}
            transition={{ delay: 3.2, duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="font-romantic text-7xl leading-none text-champagne-100 md:text-9xl"
            style={{ textShadow: "0 8px 40px rgba(0,0,0,0.5)" }}
          >
            {COUPLE.bride.first}
          </motion.span>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.4, duration: 0.8 }}
          className="mt-6 max-w-2xl font-display text-base italic leading-relaxed text-white/90 md:text-lg"
        >
          invite you to celebrate their union under a sky of a thousand stars,
          in the city of lakes and palaces.
        </motion.p>

        {/* Date strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.6, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 rounded-full border border-champagne-300/30 bg-elegantblack-900/40 px-6 py-2.5 backdrop-blur-md text-white"
        >
          <span className="font-display text-[11px] uppercase tracking-[0.4em] text-champagne-200">
            {VENUE.city}
          </span>
          <span className="h-1 w-1 rounded-full bg-champagne-300" />
          <span className="font-display text-[11px] uppercase tracking-[0.4em] text-champagne-200">
            {WEDDING.dateString}
          </span>
          <span className="h-1 w-1 rounded-full bg-champagne-300" />
          <span className="font-display text-[11px] uppercase tracking-[0.4em] text-champagne-200">
            {WEDDING.timeString}
          </span>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.8, duration: 0.9 }}
          className="mt-12"
        >
          <Countdown size="lg" variant="glass" />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 0.8 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/rsvp"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-champagne-500 via-rosegold-400 to-burgundy-600 px-9 py-4 font-display text-xs uppercase tracking-[0.4em] text-burgundy-900 transition-all hover:shadow-[0_20px_50px_-15px_rgba(217,184,122,0.6)]"
          >
            <span className="relative z-10">RSVP with love</span>
            <ArrowDown size={14} className="relative z-10 transition group-hover:translate-y-1" />
            <motion.span
              className="absolute inset-0 -translate-x-full bg-white/20"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
            />
          </Link>
          <Link
            to="/our-story"
            className="inline-flex items-center gap-3 rounded-full border border-champagne-300/30 px-9 py-4 font-display text-xs uppercase tracking-[0.4em] text-champagne-100 backdrop-blur-md transition hover:bg-champagne-300/10"
          >
            Our journey
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.4, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <div className="h-12 w-px bg-gradient-to-b from-champagne-300 to-transparent" />
            <p className="font-display text-[9px] uppercase tracking-[0.5em] text-champagne-300/70">
              Scroll
            </p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Decorative rotating mandala */}
      <motion.div
        aria-hidden
        style={{ rotate }}
        className="pointer-events-none absolute -bottom-40 right-0 h-[40rem] w-[40rem] rounded-full border border-champagne-300/10 opacity-20"
      >
        <div className="absolute inset-12 rounded-full border border-champagne-300/15" />
        <div className="absolute inset-24 rounded-full border border-champagne-300/20" />
        <div className="absolute inset-40 rounded-full border border-champagne-300/25" />
      </motion.div>
    </section>
  );
}
