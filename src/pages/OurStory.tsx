import { motion } from "framer-motion";
import { Heart, Quote } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeader from "../components/shared/SectionHeader";
import Timeline from "../components/story/Timeline";
import { COUPLE, VENUE } from "../utils/site";

/**
 * Our Story page: an immersive chronological love story.
 */
export default function OurStory() {
  return (
    <>
      <PageHero
        eyebrow="The Beginning"
        title="Our Story"
        subtitle="A tale of two strangers who met by accident, loved by choice, and chose each other every day since."
        image="https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=2400&q=80"
      />

      {/* Love letter */}
      <section className="relative overflow-hidden bg-ivory-100 py-32">
        <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-champagne-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-rosegold-400/25 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="A Letter to You"
            title="From the couple"
            align="center"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1 }}
            viewport={{ once: true, margin: "-10%" }}
            className="glass mt-14 rounded-3xl p-6 sm:mt-16 sm:rounded-[2rem] sm:p-10 md:p-14"
            style={{
              boxShadow:
                "0 30px 80px -30px rgba(139,44,68,0.25), inset 0 1px 0 rgba(255,255,255,0.7)",
            }}
          >
            <Quote size={36} className="text-champagne-500" />
            <p className="mt-6 font-display text-xl italic leading-loose text-elegantblack-800 md:text-2xl">
              "They say a wedding is the union of two families, but ours has
              also been a union of two cities, two cuisines, two playlists, and
              two very stubborn opinions on how to make the perfect chai. We
              have learned that love is not always grand gestures — sometimes it
              is simply sitting together in comfortable silence, sketching on a
              Sunday afternoon, sharing the last bite of gulab jamun, and
              knowing, without saying a word, that you are exactly where you are
              meant to be."
            </p>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-6 sm:mt-10">
              <div>
                <p className="font-romantic text-4xl text-burgundy-700 sm:text-5xl">
                  {COUPLE.monogram}
                </p>
                <p className="mt-2 font-display text-xs uppercase tracking-[0.4em] text-burgundy-500">
                  {VENUE.city} · 28.11.2026
                </p>
              </div>
              <motion.span
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="rounded-full bg-burgundy-700 p-3 text-champagne-200"
              >
                <Heart size={20} fill="currentColor" />
              </motion.span>
            </div>
          </motion.div>
        </div>
      </section>

      <Timeline />

      {/* Stats strip */}
      <section className="relative overflow-hidden bg-burgundy-800 py-24 text-champagne-100">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(217,184,122,0.15),transparent_70%)]" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 md:grid-cols-4 lg:px-12">
          {[
            { value: "173", label: "Love letters exchanged" },
            { value: "12", label: "Countries traveled together" },
            { value: "3", label: "Years of togetherness" },
            { value: "1", label: "Forever, starting now" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="font-romantic text-7xl text-champagne-300 md:text-8xl">
                {s.value}
              </p>
              <p className="mt-3 font-display text-[11px] uppercase tracking-[0.35em] text-champagne-100/70">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
