import { motion } from "framer-motion";
import { Crown, Gift, Heart, Sparkles, Users } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeader from "../components/shared/SectionHeader";
import { COUPLE } from "../utils/site";

const FAMILY = [
  {
    side: "bride",
    title: "From the Bride's Side",
    color: "from-rosegold-400/60 to-burgundy-600/40",
    members: [
      { name: "Mr. Vikram Gupta", role: "Father of the Bride", copy: "An architect who built homes — and the warmest of families — with his own two hands." },
      { name: "Mrs. Anjali Gupta", role: "Mother of the Bride", copy: "The heart of every celebration. Nibhi's grace, her laughter, her strength — all inherited from her." },
      { name: "Arjun Gupta", role: "Brother", copy: "Soldier, storyteller, and Nibhi's most loyal protector since the day she was born." },
      { name: "Meera Gupta", role: "Sister", copy: "An artist whose paintings now adorn the walls of the family home — and Nibhi's heart." },
      { name: "Dadi Amma", role: "Paternal Grandmother", copy: "The keeper of recipes, lullabies, and the family's most treasured stories." },
    ],
  },
  {
    side: "groom",
    title: "From the Groom's Side",
    color: "from-champagne-500/60 to-burgundy-700/40",
    members: [
      { name: "Mr. Rajesh Gupta", role: "Father of the Groom", copy: "A man of few words and infinite wisdom. Ashu's first hero, his steadiest compass." },
      { name: "Mrs. Meera Gupta", role: "Mother of the Groom", copy: "A classical vocalist whose music filled Ashu's childhood with melody and meaning." },
      { name: "Kabir Gupta", role: "Brother", copy: "A techie, a prankster, and the reason Ashu's childhood was never quiet." },
      { name: "Naina Gupta", role: "Sister", copy: "A doctor, a dreamer, and Ashu's favorite partner-in-crime at every family function." },
      { name: "Nani", role: "Maternal Grandmother", copy: "Whose prayers and pickles have sustained this family for three generations." },
    ],
  },
];

const ELDERS = [
  {
    icon: Crown,
    title: "Panditji",
    copy: "Our family priest who will guide us through every mantra, every aarti, every saat phere.",
  },
  {
    icon: Heart,
    title: "The Godparents",
    copy: "Uncles, aunts, and dear friends who've watched us grow, stumble, and rise again.",
  },
  {
    icon: Gift,
    title: "Honored Elders",
    copy: "Grandparents, great-grandparents, and the elders of our joint families — the roots of our tree.",
  },
  {
    icon: Users,
    title: "Our Chosen Family",
    copy: "Friends who became siblings — the late-night callers, the dreamers-by-our-side, the forever crew.",
  },
];

/**
 * Family page — beautifully showcases both sides of the family.
 */
export default function Family() {
  return (
    <>
      <PageHero
        eyebrow="Roots & Wings"
        title="Our Family"
        subtitle="Two families, woven together by love, tradition, and a shared excitement for what comes next."
        image="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2400&q=80"
      />

      {/* Letter to family */}
      <section className="relative bg-ivory-100 py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="With Gratitude"
            title="A note to our family"
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="glass mt-14 rounded-3xl bg-white p-6 sm:rounded-[2.5rem] sm:p-10 md:p-14"
            style={{
              boxShadow:
                "0 30px 80px -30px rgba(77,18,35,0.25), inset 0 1px 0 rgba(255,255,255,0.7)",
            }}
          >
            <p className="font-display text-lg italic leading-loose text-elegantblack-800 md:text-xl">
              "To our grandparents who blessed this union before we were born,
              to our parents who have spent a lifetime building homes we could
              fall in love from, and to our siblings — our first friends, our
              fiercest protectors — this wedding is as much yours as it is
              ours. Every ritual, every song, every flower has been chosen with
              you in mind. We cannot wait to walk down the aisle knowing that
              every pair of eyes in the room has shaped the people we've
              become."
            </p>
            <p className="mt-8 font-romantic text-4xl text-burgundy-700">
              {COUPLE.monogram}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Two sides */}
      <section className="relative bg-gradient-to-b from-ivory-100 via-beige-100 to-ivory-100 py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          {FAMILY.map((side, idx) => (
            <div key={side.side} className="mb-24 last:mb-0">
              <SectionHeader
                eyebrow={idx === 0 ? "Side One" : "Side Two"}
                title={side.title}
                subtitle={
                  idx === 0
                    ? "The family that raised the woman of our dreams."
                    : "The family that shaped the man we love."
                }
                theme="light"
              />

              <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {side.members.map((m, i) => (
                  <motion.div
                    key={m.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: i * 0.08 }}
                    viewport={{ once: true }}
                    className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <div
                      className={`absolute -inset-px rounded-3xl bg-gradient-to-br ${side.color} opacity-0 blur-xl transition group-hover:opacity-60`}
                    />
                    <div className="relative">
                      <div
                        className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${side.color} text-burgundy-900`}
                      >
                        <Users size={20} />
                      </div>
                      <h4 className="font-romantic text-3xl text-burgundy-800">
                        {m.name}
                      </h4>
                      <p className="mt-1 font-display text-[11px] uppercase tracking-[0.3em] text-burgundy-600">
                        {m.role}
                      </p>
                      <p className="mt-5 font-sans text-sm leading-relaxed text-elegantblack-700/75">
                        {m.copy}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Honored elders */}
      <section className="bg-elegantblack-900 py-32 text-champagne-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="Honored & Celebrated"
            title="The pillars of our lives"
            subtitle="The elders, godparents, and chosen family whose blessings and love hold us up."
            theme="dark"
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ELDERS.map((e, i) => (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="glass-dark rounded-2xl p-8"
              >
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-champagne-500 to-rosegold-400 text-burgundy-900">
                  <e.icon size={18} />
                </span>
                <h4 className="font-romantic text-3xl text-champagne-100">{e.title}</h4>
                <p className="mt-3 font-sans text-sm leading-relaxed text-champagne-100/65">
                  {e.copy}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="inline-flex items-center gap-3 rounded-full border border-champagne-300/30 px-8 py-3 font-display text-xs uppercase tracking-[0.4em] text-champagne-200 backdrop-blur-md bg-elegantblack-900/40">
              <Sparkles size={14} />
              {COUPLE.monogram} · United by love, joined by family
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
