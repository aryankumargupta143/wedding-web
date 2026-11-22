import { motion } from "framer-motion";
import { Camera, Heart, Mail, MapPin, Music, Sparkles } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeader from "../components/shared/SectionHeader";
import { COUPLE } from "../utils/site";

const PROFILES = [
  {
    key: "bride",
    data: COUPLE.bride,
    portrait:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
    detail:
      "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=1200&q=80",
    accent: ["#c97f6a", "#f0b8a9"],
    signature: "R",
    partner: COUPLE.groom.first,
    partnerMessage:
      "She finds poetry in the smallest moments. I fell in love with her before I even understood why.",
  },
  {
    key: "groom",
    data: COUPLE.groom,
    portrait:
      "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=80",
    detail:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
    accent: ["#6d1f33", "#a8425a"],
    signature: "A",
    partner: COUPLE.bride.first,
    partnerMessage:
      "He listens like a poet and loves like a monsoon — quietly, completely, and with the promise of forever.",
  },
];

/**
 * Bride & Groom page — immersive dual profile presentation.
 */
export default function BrideGroom() {
  return (
    <>
      <PageHero
        eyebrow="The Couple"
        title="Bride & Groom"
        subtitle="Two hearts, two stories, one beautiful forever."
        image="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2400&q=80"
      />

      <div className="space-y-32 bg-ivory-100 pb-32 pt-12 md:space-y-44">
        {PROFILES.map((p, i) => (
          <ProfileSection key={p.key} profile={p} flip={i % 2 === 1} />
        ))}
      </div>

      {/* From each other */}
      <section className="relative overflow-hidden bg-gradient-to-br from-burgundy-800 via-burgundy-700 to-elegantblack-900 py-32 text-champagne-100">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(217,184,122,0.18),transparent_55%),radial-gradient(circle_at_75%_70%,rgba(168,93,73,0.2),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="In Their Words"
            title="From each other"
            theme="dark"
          />

          <div className="mt-20 grid gap-10 md:grid-cols-2">
            {PROFILES.map((p, i) => (
              <motion.div
                key={p.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: i * 0.15 }}
                viewport={{ once: true, margin: "-10%" }}
                className="glass-dark rounded-3xl p-6 sm:p-10"
              >
                <p className="font-display text-[11px] uppercase tracking-[0.4em] text-champagne-300">
                  What {p.data.first} says about {p.partner}
                </p>
                <p className="mt-6 font-display text-xl italic leading-relaxed text-champagne-100">
                  "{p.partnerMessage}"
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full text-xl font-romantic"
                    style={{
                      background: `linear-gradient(135deg, ${p.accent[0]}, ${p.accent[1]})`,
                      color: "#fdfcf9",
                    }}
                  >
                    {p.signature}
                  </div>
                  <div>
                    <p className="font-romantic text-3xl text-champagne-200">
                      {p.data.first}
                    </p>
                    <p className="font-display text-[10px] uppercase tracking-[0.3em] text-champagne-300/70">
                      {p.data.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiz / details */}
      <section className="bg-ivory-100 py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="Favorites & Quirks"
            title="Get to know them"
          />

          <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Music,
                title: "Their song",
                bride: "Tum Hi Ho — Arijit Singh",
                groom: "La Vie en Rose — Edith Piaf",
              },
              {
                icon: Camera,
                title: "First photo",
                bride: "Paris, 2018 · The cappuccino incident",
                groom: "Mumbai, 2019 · Her sleeping on the flight",
              },
              {
                icon: MapPin,
                title: "Dream destination",
                bride: "Kyoto during cherry blossom season",
                groom: "A cabin in the Norwegian fjords",
              },
              {
                icon: Mail,
                title: "First message",
                bride: "A sketch with the caption 'sorry about the coffee'",
                groom: "Five paragraphs about a book she once mentioned",
              },
              {
                icon: Heart,
                title: "Best date",
                bride: "Cooking pasta in the rain, Mumbai",
                groom: "A walk through the Louvre after closing",
              },
              {
                icon: Sparkles,
                title: "Future together",
                bride: "A small studio, a big library, and a garden",
                groom: "A home filled with music, books, and tiny feet",
              },
            ].map((q, i) => (
              <motion.div
                key={q.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                viewport={{ once: true }}
                className="group relative h-full rounded-2xl border border-champagne-500/30 bg-white p-7 transition-all hover:-translate-y-1 hover:border-champagne-500 hover:shadow-2xl"
              >
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-burgundy-700 text-champagne-200">
                  <q.icon size={16} />
                </span>
                <h4 className="font-display text-sm uppercase tracking-[0.3em] text-burgundy-600">
                  {q.title}
                </h4>
                <div className="mt-5 space-y-2">
                  <p className="font-romantic text-3xl text-burgundy-800">
                    {COUPLE.bride.first}
                  </p>
                  <p className="font-sans text-sm text-elegantblack-700/75">
                    {q.bride}
                  </p>
                  <div className="my-3 h-px bg-gradient-to-r from-transparent via-champagne-500/40 to-transparent" />
                  <p className="font-romantic text-3xl text-champagne-700">
                    {COUPLE.groom.first}
                  </p>
                  <p className="font-sans text-sm text-elegantblack-700/75">
                    {q.groom}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ProfileSection({
  profile,
  flip,
}: {
  profile: (typeof PROFILES)[number];
  flip: boolean;
}) {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-12 lg:px-12">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: flip ? 60 : -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
          viewport={{ once: true, margin: "-10%" }}
          className={`relative ${flip ? "md:order-2" : ""} md:col-span-5`}
        >
          <div
            className="absolute -inset-3 rounded-[3rem] opacity-50 blur-2xl"
            style={{
              background: `linear-gradient(135deg, ${profile.accent[0]}40, ${profile.accent[1]}40)`,
            }}
          />
          <div className="relative overflow-hidden rounded-[3rem] bg-white p-3 shadow-2xl">
            <div className="overflow-hidden rounded-[2.5rem]">
              <img
                src={profile.portrait}
                alt={profile.data.full}
                className="h-[26rem] w-full object-cover transition-transform duration-[1500ms] hover:scale-110 sm:h-[40rem]"
                loading="lazy"
              />
            </div>
            <div className="mt-5 flex items-center justify-between px-3 pb-2">
              <p className="font-display text-[10px] uppercase tracking-[0.5em] text-burgundy-600">
                {profile.data.title}
              </p>
              <p className="font-romantic text-3xl text-burgundy-800">
                {profile.data.first}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Content side */}
        <motion.div
          initial={{ opacity: 0, x: flip ? -60 : 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.15 }}
          viewport={{ once: true, margin: "-10%" }}
          className={`md:col-span-7 ${flip ? "" : "md:order-1"}`}
        >
          <p className="font-display text-[11px] uppercase tracking-[0.5em] text-burgundy-600">
            {profile.data.parent}
          </p>
          <h2
            className="mt-3 font-romantic leading-[0.95] text-gradient-gold"
            style={{
              backgroundSize: "200% 200%",
            }}
          >
            <span className="text-6xl sm:text-7xl md:text-[7.5rem]">{profile.data.first}</span>
            <span className="block font-display text-2xl italic text-elegantblack-700/80 md:text-3xl">
              {profile.data.last}
            </span>
          </h2>

          <p className="mt-8 max-w-xl font-display text-lg italic leading-relaxed text-elegantblack-700/85">
            {profile.data.bio}
          </p>

          {/* Hobbies */}
          <div className="mt-10">
            <p className="font-display text-[10px] uppercase tracking-[0.4em] text-burgundy-600">
              Loves
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {profile.data.hobbies.map((h) => (
                <span
                  key={h}
                  className="rounded-full border border-champagne-500/40 bg-champagne-500/10 px-4 py-1.5 font-display text-xs uppercase tracking-[0.2em] text-burgundy-700"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { v: "3", l: "Siblings" },
              { v: "2", l: "Cities" },
              { v: "∞", l: "Dreams" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-romantic text-6xl leading-none text-burgundy-700">
                  {s.v}
                </p>
                <p className="mt-2 font-display text-[10px] uppercase tracking-[0.3em] text-elegantblack-700/60">
                  {s.l}
                </p>
              </div>
            ))}
          </div>

          {/* Decorative signature */}
          <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-champagne-500/30 pt-8 sm:mt-12">
            <p className="font-romantic text-4xl text-burgundy-600 sm:text-5xl">
              With love, {profile.data.first}
            </p>
            <span
              className="flex h-16 w-16 items-center justify-center rounded-full text-3xl text-champagne-100"
              style={{
                background: `linear-gradient(135deg, ${profile.accent[0]}, ${profile.accent[1]})`,
              }}
            >
              {profile.signature}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
