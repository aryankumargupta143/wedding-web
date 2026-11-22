import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeader from "../components/shared/SectionHeader";
import { VENUE } from "../utils/site";

const EVENTS = [
  {
    day: "Day 01",
    date: "25 November 2026",
    name: "Mehndi",
    tagline: "A canvas of henna & joy",
    time: "10:00 AM – 2:00 PM",
    attire: "Sunshine Yellow & Marigold",
    description:
      "An intimate morning of henna, laughter, and folk songs. Ashu will attempt to sit still while Nibhi's hands are adorned with intricate patterns — each motif a silent prayer for a beautiful marriage.",
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1400&q=80",
    accent: "from-rosegold-400 to-champagne-500",
    palette: "rosegold",
  },
  {
    day: "Day 02",
    date: "26 November 2026",
    name: "Sangeet",
    tagline: "A night of music, dance & dazzle",
    time: "7:00 PM – Midnight",
    attire: "Indowestern Glamour",
    description:
      "Two families, two stages, a hundred dancers. Expect competitive choreography, surprise solo performances, and a live band that will keep the dance floor glowing until the stars fade.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80",
    accent: "from-champagne-500 to-burgundy-600",
    palette: "gold",
  },
  {
    day: "Day 03",
    date: "27 November 2026",
    name: "Haldi",
    tagline: "Blessings of turmeric & sunshine",
    time: "9:30 AM – 12:30 PM",
    attire: "Yellow & White (it will stain!)",
    description:
      "A gentle, joyous ceremony where turmeric paste is applied to the couple by family elders. Held in the palace gardens among marigold garlands, fresh jasmine, and the songs of the women in the family.",
    image:
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1400&q=80",
    accent: "from-champagne-400 to-rosegold-400",
    palette: "sun",
  },
  {
    day: "Day 04",
    date: "28 November 2026",
    name: "The Wedding",
    tagline: "Saat phere · seven vows · one forever",
    time: "6:30 PM – 11:30 PM",
    attire: "Royal Indian Formal",
    description:
      "As dusk falls over Lake Pichola, Ashu & Nibhi will exchange garlands, walk seven rounds around the sacred fire, and bind their lives together in the presence of Agni, family, and forever. The reception follows under a canopy of a thousand lights.",
    image:
      "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=1400&q=80",
    accent: "from-burgundy-600 to-elegantblack-900",
    palette: "burgundy",
  },
];

/**
 * Events page — animated schedule of all wedding ceremonies.
 */
export default function Events() {
  return (
    <>
      <PageHero
        eyebrow="The Celebration"
        title="Events"
        subtitle="Four days of ceremonies, each rich with tradition, music, and the warmth of two families becoming one."
        image="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="relative overflow-hidden bg-ivory-100 py-32">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-champagne-500/30 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-2/3 h-96 w-96 rounded-full bg-rosegold-400/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="Four Sacred Days"
            title="The Schedule"
            subtitle="Each ritual carries centuries of meaning. We invite you to participate, to sing, to dance, and to bless the couple at every step."
          />

          <div className="mt-20 space-y-12">
            {EVENTS.map((e, i) => (
              <EventCard key={e.name} event={e} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Notes */}
      <section className="bg-elegantblack-900 py-24 text-champagne-100">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3 md:px-12">
          {[
            {
              icon: Sparkles,
              title: "Dress code",
              copy: "Indian formal or festive wear is encouraged. Each event has a suggested color palette to help create stunning group photographs.",
            },
            {
              icon: Calendar,
              title: "Save the dates",
              copy: "All events are by invitation. Kindly RSVP for each ceremony separately so we can prepare your seating and meals accordingly.",
            },
            {
              icon: MapPin,
              title: "Getting there",
              copy: `The celebrations are centered at ${VENUE.name}. Complimentary shuttles will run between partner hotels and the venue.`,
            },
          ].map((n, i) => (
            <motion.div
              key={n.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="border border-champagne-300/15 rounded-2xl bg-burgundy-800/40 backdrop-blur-md p-8"
            >
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-champagne-500 to-rosegold-400 text-burgundy-900">
                <n.icon size={18} />
              </span>
              <h4 className="font-display text-xl text-champagne-100">
                {n.title}
              </h4>
              <p className="mt-3 font-sans text-sm leading-relaxed text-champagne-100/70">
                {n.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

function EventCard({
  event,
  index,
}: {
  event: (typeof EVENTS)[number];
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
      viewport={{ once: true, margin: "-10%" }}
      className={`group relative grid gap-0 overflow-hidden rounded-3xl bg-white shadow-2xl sm:rounded-[3rem] md:grid-cols-12`}
    >
      {/* Image */}
      <div
        className={`relative md:col-span-5 ${
          isEven ? "" : "md:order-2"
        }`}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${event.accent} mix-blend-soft-light opacity-30`} />
        <img
          src={event.image}
          alt={event.name}
          loading="lazy"
          className="h-64 w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110 sm:h-full sm:min-h-[420px]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-6 sm:p-8">
          <p className="font-display text-[10px] uppercase tracking-[0.4em] text-champagne-200">
            {event.day}
          </p>
          <p className="mt-1 font-romantic text-3xl text-champagne-100">
            {event.date}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className={`relative ${isEven ? "" : "md:order-1"} p-6 sm:p-10 md:col-span-7 md:p-14`}>
        <div className="flex items-start justify-between">
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.4em] text-burgundy-600">
              Ceremony
            </p>
            <h3
              className="mt-2 font-romantic leading-[0.95] text-gradient-gold"
              style={{ fontSize: "clamp(3.5rem, 7vw, 6rem)" }}
            >
              {event.name}
            </h3>
            <p className="mt-2 font-display text-base italic text-elegantblack-700/80 sm:mt-3 sm:text-lg">
              {event.tagline}
            </p>
          </div>
          <span
            aria-hidden
            className={`hidden h-16 w-16 rounded-full bg-gradient-to-br ${event.accent} md:block`}
          />
        </div>

          <p className="mt-6 max-w-lg font-display text-base leading-relaxed text-elegantblack-700/80 sm:mt-8">
          {event.description}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-champagne-500/20 pt-6 sm:mt-10 sm:gap-6 sm:pt-8 md:grid-cols-3">
          <Info label="When" value={event.time} icon={Clock} />
          <Info label="Dress" value={event.attire} icon={Sparkles} />
          <Info label="Venue" value={VENUE.name} icon={MapPin} />
        </div>
      </div>
    </motion.div>
  );
}

function Info({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: any;
}) {
  return (
    <div>
      <p className="flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.3em] text-burgundy-600">
        <Icon size={12} />
        {label}
      </p>
      <p className="mt-2 font-display text-sm text-elegantblack-800">{value}</p>
    </div>
  );
}
