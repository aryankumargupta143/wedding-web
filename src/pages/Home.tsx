import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Camera, Heart, Sparkles, Stars } from "lucide-react";
import { useRef } from "react";
import Hero from "../components/home/Hero";
import SectionHeader from "../components/shared/SectionHeader";
import { COUPLE, VENUE, WEDDING } from "../utils/site";

const HIGHLIGHTS = [
  {
    icon: Stars,
    title: "A Royal Affair",
    copy: "Four days of ceremonies at one of India's most iconic palaces — from mehndi under the mango grove to the saat phere by the lake.",
  },
  {
    icon: Heart,
    title: "Crafted with Love",
    copy: "Every detail — the marigold garlands, the hand-painted invitations, the family recipes — has been woven with intention.",
  },
  {
    icon: Camera,
    title: "Documented Forever",
    copy: "A team of cinematographers and photographers will capture every glance, every tear, every dance — so the memories live forever.",
  },
  {
    icon: Sparkles,
    title: "Shared with You",
    copy: "Weddings are incomplete without the people who've shaped us. Your presence will make this story truly ours.",
  },
];

/**
 * Home page — full hero, story teaser, highlights, couple preview and CTA.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <IntroSection />
      <HighlightsSection />
      <CouplePreview />
      <RSVPSection />
    </>
  );
}

/* ===================== Sections ===================== */

function IntroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-ivory-100 via-beige-100 to-ivory-100 py-32"
    >
      {/* Floating ornament */}
      <motion.div
        aria-hidden
        style={{ y }}
        className="pointer-events-none absolute -left-40 top-0 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(217,184,122,0.35),transparent_60%)] blur-3xl"
      />
      <motion.div
        aria-hidden
        style={{ y: useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]) }}
        className="pointer-events-none absolute -right-32 bottom-0 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(201,127,106,0.28),transparent_60%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-[11px] uppercase tracking-[0.5em] text-burgundy-600">
              Welcome to the celebration
            </p>
            <h3 className="mt-3 font-romantic text-5xl leading-[1] text-gradient-gold sm:text-6xl md:text-7xl">
              A love written in stardust
            </h3>
            <p className="mt-6 font-display text-lg italic leading-relaxed text-elegantblack-700/80">
              From a chance meeting in a quiet Parisian café to dances under
              monsoon skies — Ashu & Nibhi have spent three years collecting
              moments. Now, they invite you to witness the moment that begins
              the rest of their forever.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/our-story"
                className="group inline-flex items-center gap-3 rounded-full bg-burgundy-700 px-7 py-3.5 font-display text-xs uppercase tracking-[0.4em] text-champagne-100 transition hover:bg-burgundy-600 hover:shadow-xl"
              >
                Read their story
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/gallery"
                className="rounded-full border border-burgundy-600/40 px-7 py-3.5 font-display text-xs uppercase tracking-[0.4em] text-burgundy-700 transition hover:bg-burgundy-700 hover:text-champagne-100"
              >
                Glimpse the moments
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
                viewport={{ once: true, margin: "-10%" }}
                className="-mt-10 overflow-hidden rounded-3xl"
                style={{
                  boxShadow:
                    "0 30px 80px -30px rgba(77,18,35,0.35), inset 0 1px 0 rgba(255,255,255,0.4)",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80"
                  alt="Couple walking"
                  loading="lazy"
                  className="h-72 w-full object-cover transition-transform duration-[1200ms] hover:scale-110 md:h-96"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
                viewport={{ once: true, margin: "-10%" }}
                className="overflow-hidden rounded-3xl"
                style={{
                  boxShadow:
                    "0 30px 80px -30px rgba(77,18,35,0.35), inset 0 1px 0 rgba(255,255,255,0.4)",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80"
                  alt="Wedding details"
                  loading="lazy"
                  className="h-80 w-full object-cover transition-transform duration-[1200ms] hover:scale-110 md:h-[28rem]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HighlightsSection() {
  return (
    <section className="relative overflow-hidden bg-elegantblack-900 py-32 text-champagne-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(217,184,122,0.18),transparent_55%),radial-gradient(circle_at_75%_75%,rgba(168,93,73,0.2),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeader
          eyebrow="The Celebration"
          title="Four days · one forever"
          subtitle="From the vibrant hues of mehndi to the sacred flames of the saat phere — every ritual tells a chapter of our love."
          theme="dark"
        />

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true, margin: "-10%" }}
              className="glass-dark group relative h-full rounded-3xl p-8 transition-all hover:-translate-y-1 hover:bg-elegantblack-900/60"
            >
              <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-champagne-500 to-rosegold-400 text-burgundy-900">
                <h.icon size={18} />
              </span>
              <h4 className="font-display text-xl text-champagne-100">
                {h.title}
              </h4>
              <p className="mt-3 font-sans text-sm leading-relaxed text-champagne-100/65">
                {h.copy}
              </p>
              <div className="mt-6 h-px w-12 bg-gradient-to-r from-champagne-400 to-transparent transition-all group-hover:w-24" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CouplePreview() {
  return (
    <section className="relative bg-ivory-100 py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeader
          eyebrow="The Couple"
          title="Two worlds, one forever"
          subtitle="She is poetry in motion. He is the calm between verses. Together, they are a song the universe has hummed since the first star was lit."
        />

        <div className="mt-20 grid gap-10 md:grid-cols-2">
          {[
            {
              name: COUPLE.bride.first,
              role: COUPLE.bride.title,
              image:
                "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
              accent: "from-rosegold-400/30 to-burgundy-500/30",
              side: "left",
            },
            {
              name: COUPLE.groom.first,
              role: COUPLE.groom.title,
              image:
                "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=80",
              accent: "from-champagne-500/40 to-burgundy-600/30",
              side: "right",
            },
          ].map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: i * 0.15 }}
              viewport={{ once: true, margin: "-10%" }}
              className="group relative"
            >
              <div className={`absolute -inset-1 rounded-[3rem] bg-gradient-to-br ${p.accent} opacity-50 blur-2xl transition-opacity group-hover:opacity-90`} />
              <div className="relative overflow-hidden rounded-[3rem] bg-white p-3 shadow-2xl">
                <div className="overflow-hidden rounded-[2.5rem]">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-[24rem] w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110 sm:h-[34rem]"
                  />
                </div>
                <div className="mt-6 flex items-end justify-between px-4 pb-2">
                  <div>
                    <p className="font-display text-[10px] uppercase tracking-[0.5em] text-burgundy-600">
                      {p.role}
                    </p>
                    <p className="font-romantic text-5xl leading-none text-burgundy-800">
                      {p.name}
                    </p>
                  </div>
                  <ArrowRight size={22} className="text-burgundy-600 transition group-hover:translate-x-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/bride-groom"
            className="inline-flex items-center gap-3 rounded-full bg-burgundy-700 px-9 py-4 font-display text-xs uppercase tracking-[0.4em] text-champagne-100 transition hover:bg-burgundy-600 hover:shadow-2xl"
          >
            Discover their worlds
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function RSVPSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-burgundy-800 via-burgundy-700 to-elegantblack-900 py-32 text-champagne-100">
      <div className="pointer-events-none absolute inset-0 opacity-30 mix-blend-screen">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-elegantblack-900/80 via-burgundy-800/60 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-[11px] uppercase tracking-[0.5em] text-champagne-300">
              Join us, in person
            </p>
            <h3 className="mt-3 font-romantic text-5xl leading-[1] text-champagne-100 sm:text-6xl md:text-8xl">
              We can't imagine<br />
              <span className="text-gradient-gold">without you</span>
            </h3>
            <p className="mt-6 max-w-xl font-display text-base italic leading-relaxed text-champagne-100/80">
              A wedding is a tapestry of people who have shaped two lives. Your
              laughter, your tears, your blessings — they complete this
              celebration. Kindly RSVP before the 15th of October.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/rsvp"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-champagne-500 via-rosegold-400 to-burgundy-500 px-9 py-4 font-display text-xs uppercase tracking-[0.4em] text-burgundy-900 transition hover:shadow-[0_30px_60px_-20px_rgba(245,230,200,0.6)]"
              >
                Send your RSVP
                <ArrowRight size={14} className="transition group-hover:translate-x-1" />
              </Link>
              <Link
                to="/venue"
                className="rounded-full border border-champagne-300/30 px-9 py-4 font-display text-xs uppercase tracking-[0.4em] text-champagne-100 backdrop-blur-md transition hover:bg-champagne-300/10"
              >
                Travel & venue
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              className="glass-dark rounded-3xl p-6 sm:p-8 md:p-10"
            >
              <p className="font-display text-[11px] uppercase tracking-[0.4em] text-champagne-300">
                The Occasion
              </p>
              <p className="mt-3 font-romantic text-5xl text-champagne-100">
                {WEDDING.dateString}
              </p>
              <p className="mt-2 font-display italic text-champagne-100/80">
                {WEDDING.timeString}
              </p>
              <div className="mt-6 h-px bg-gradient-to-r from-transparent via-champagne-400/40 to-transparent" />
              <p className="mt-6 font-display text-[11px] uppercase tracking-[0.3em] text-champagne-300">
                Where
              </p>
              <p className="mt-2 font-display text-lg text-champagne-100">
                {VENUE.name}
              </p>
              <p className="mt-1 text-sm text-champagne-100/65">{VENUE.city}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
