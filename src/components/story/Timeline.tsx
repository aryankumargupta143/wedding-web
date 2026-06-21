import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MapPin, Quote } from "lucide-react";

const STORY = [
  {
    year: "2018",
    title: "Coffee in Paris",
    place: "Le Marais, Paris",
    copy: "On a rain-soaked Sunday, Ashu spilled an entire cappuccino on Nibhi's sketchbook. She forgave him only after he agreed to sit for three hours while she sketched his sheepish smile.",
    image:
      "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
  },
  {
    year: "2019",
    title: "Letters & Long-Distance",
    place: "Mumbai ⇄ New York",
    copy: "Twelve time zones, 7,800 miles, 173 handwritten letters. Some love stories are told in postcards, others in the quiet patience of waiting.",
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=80",
  },
  {
    year: "2021",
    title: "The Proposal",
    place: "Jodhpur, Rajasthan",
    copy: "Under a canopy of marigolds at the Mehrangarh Fort, Ashu got down on one knee as a thousand diyas flickered in the wind. Nibhi said yes before he could finish the question.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
  },
  {
    year: "2024",
    title: "Building a Home",
    place: "Bandra, Mumbai",
    copy: "A tiny apartment filled with books, plants, and the smell of fresh chai. They adopted a kitten named Ladoo and learned that home is simply wherever the other is.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
  },
  {
    year: "2026",
    title: "The Wedding",
    place: "Udaipur, Rajasthan",
    copy: "Surrounded by family, friends, and a thousand years of tradition — Ashu & Nibhi will finally become one story, written in gold.",
    image:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
  },
];

/**
 * Animated vertical timeline where each chapter reveals as you scroll.
 */
export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative bg-ivory-100 py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <div ref={ref} className="relative">
          {/* Vertical line */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-champagne-500/60 to-transparent md:block"
          />
          <motion.div
            aria-hidden
            style={{ height: lineHeight }}
            className="pointer-events-none absolute left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-rosegold-400 via-burgundy-500 to-champagne-500 md:block"
          />

          <div className="space-y-24 md:space-y-36">
            {STORY.map((chapter, i) => (
              <Chapter key={chapter.year} chapter={chapter} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Chapter({
  chapter,
  index,
}: {
  chapter: (typeof STORY)[number];
  index: number;
}) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
      viewport={{ once: true, margin: "-15%" }}
      className="relative grid items-center gap-10 md:grid-cols-12"
    >
      {/* Center dot */}
      <span
        aria-hidden
        className="absolute left-1/2 top-12 hidden h-5 w-5 -translate-x-1/2 rounded-full border-4 border-ivory-100 bg-burgundy-600 shadow-[0_0_30px_rgba(139,44,68,0.45)] md:block"
      >
        <span className="absolute inset-0 -m-1 rounded-full border border-champagne-500/40" />
      </span>

      {/* Image */}
      <div
        className={`md:col-span-5 ${
          isLeft ? "md:order-1" : "md:order-2 md:col-start-8"
        }`}
      >
        <div className="relative">
          <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-br from-champagne-500/30 to-rosegold-400/30 opacity-60 blur-xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-2 shadow-2xl">
            <div className="overflow-hidden rounded-[2rem]">
              <img
                src={chapter.image}
                alt={chapter.title}
                loading="lazy"
                className="h-72 w-full object-cover transition-transform duration-[1500ms] hover:scale-110 md:h-96"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className={`md:col-span-5 ${
          isLeft ? "md:order-2 md:col-start-7" : "md:order-1"
        }`}
      >
        <p className="font-romantic text-7xl leading-none text-champagne-500/70">
          {chapter.year}
        </p>
        <h3 className="mt-2 font-display text-3xl text-burgundy-800 md:text-5xl">
          {chapter.title}
        </h3>
        <p className="mt-3 flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.3em] text-rosegold-500">
          <MapPin size={12} />
          {chapter.place}
        </p>
        <p className="mt-6 max-w-md font-display text-base italic leading-relaxed text-elegantblack-700/80">
          <Quote size={16} className="mr-2 inline text-champagne-500" />
          {chapter.copy}
        </p>
      </div>
    </motion.div>
  );
}
