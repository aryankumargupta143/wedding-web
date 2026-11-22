import { motion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  Clock,
  Hotel,
  MapPin,
  Plane,
  Sparkles,
  Utensils,
} from "lucide-react";
import PageHero from "../components/shared/PageHero";
import SectionHeader from "../components/shared/SectionHeader";
import { VENUE } from "../utils/site";

/**
 * Venue page with interactive map, directions and partner hotels.
 */
export default function Venue() {
  return (
    <>
      <PageHero
        eyebrow="The Place"
        title={VENUE.name}
        subtitle="Where four days of love, laughter, and legacy will unfold."
        image="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=2400&q=80"
      />

      {/* Hero venue card */}
      <section className="relative -mt-20 bg-ivory-100 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="glass relative overflow-hidden rounded-[3rem] bg-white p-2 shadow-2xl md:p-3"
          >
            <div className="overflow-hidden rounded-[2.5rem]">
              <img
                src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=2000&q=80"
                alt={VENUE.name}
                loading="lazy"
                className="h-64 w-full object-cover sm:h-[36rem]"
              />
            </div>
            <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-12 md:p-12">
              <div className="md:col-span-7">
                <p className="font-display text-[11px] uppercase tracking-[0.4em] text-burgundy-600">
                  The Setting
                </p>
                <h3 className="mt-2 font-romantic text-4xl text-burgundy-800 sm:text-5xl md:text-6xl">
                  A palace by the lake
                </h3>
                <p className="mt-6 font-display text-base italic leading-relaxed text-elegantblack-700/80">
                  {VENUE.description}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-2 sm:gap-6">
                  <span className="rounded-full border border-champagne-500/40 bg-champagne-500/10 px-3 py-1.5 font-display text-[9px] uppercase tracking-[0.2em] text-burgundy-700 sm:px-4 sm:text-[10px] sm:tracking-[0.3em]">
                    Heritage Property
                  </span>
                  <span className="rounded-full border border-champagne-500/40 bg-champagne-500/10 px-3 py-1.5 font-display text-[9px] uppercase tracking-[0.2em] text-burgundy-700 sm:px-4 sm:text-[10px] sm:tracking-[0.3em]">
                    Lakefront
                  </span>
                  <span className="rounded-full border border-champagne-500/40 bg-champagne-500/10 px-3 py-1.5 font-display text-[9px] uppercase tracking-[0.2em] text-burgundy-700 sm:px-4 sm:text-[10px] sm:tracking-[0.3em]">
                    Royal Courtyards
                  </span>
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="space-y-5" >
                  <Info  icon={MapPin} label="Address" value={VENUE.address} />
                  <Info icon={Clock} label="Check-in from" value="2:00 PM · 25 Nov" />
                  <Info icon={Utensils} label="Dining" value="Traditional Rajasthani & global cuisines" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Interactive map */}
      <section className="relative overflow-hidden bg-elegantblack-900 py-32 text-champagne-100">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(217,184,122,0.18),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="Find Your Way"
            title="Directions"
            subtitle="The palace is a short drive from Udaipur's Maharana Pratap Airport. We've arranged complimentary transfers for all our guests."
            theme="dark"
          />

          <div className="mt-16 grid gap-8 md:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              className="md:col-span-4 space-y-5"
            >
              {[
                {
                  icon: Plane,
                  label: "By Air",
                  copy: "60 minutes from Maharana Pratap Airport (UDR). Complimentary airport pickup for guests staying at partner hotels.",
                },
                {
                  icon: Hotel,
                  label: "By Train",
                  copy: "Udaipur City Railway Station is 8 km away. Pre-paid taxis and our concierge service are available at the platform.",
                },
                {
                  icon: Sparkles,
                  label: "By Road",
                  copy: "A scenic 6-hour drive from Ahmedabad, 11 hours from Delhi. Chauffeur services can be arranged on request.",
                },
                {
                  icon: Camera,
                  label: "Parking",
                  copy: "Valet parking available at the North Gate of the palace for all functions.",
                },
              ].map((d) => (
                <div
                  key={d.label}
                  className="glass-dark rounded-2xl p-6 transition hover:bg-elegantblack-900/70"
                >
                  <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-champagne-500 to-rosegold-400 text-burgundy-900">
                    <d.icon size={16} />
                  </span>
                  <h4 className="font-display text-lg text-champagne-100">{d.label}</h4>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-champagne-100/70">
                    {d.copy}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Embedded map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              className="relative md:col-span-8"
            >
              <div className="relative overflow-hidden rounded-3xl border border-champagne-300/30">
                <iframe
                  title={`${VENUE.name} map`}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=73.66%2C24.57%2C73.71%2C24.61&layer=mapnik&marker=${VENUE.lat}%2C${VENUE.lng}`}
                  className="h-72 w-full sm:h-[34rem]"
                  loading="lazy"
                  style={{ border: 0 }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-burgundy-700/10 via-transparent to-elegantblack-900/30" />
                <div className="pointer-events-none absolute right-6 top-6 rounded-2xl glass-dark px-5 py-3 text-sm">
                  <p className="font-display text-[10px] uppercase tracking-[0.4em] text-champagne-300">
                    Location
                  </p>
                  <p className="mt-1 font-romantic text-2xl text-champagne-100">
                    {VENUE.name}
                  </p>
                  <p className="mt-1 text-xs text-champagne-100/60">{VENUE.city}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partner hotels */}
      <section className="bg-ivory-100 py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="Stay With Us"
            title="Partner Hotels"
            subtitle="We've curated a selection of beautiful properties close to the venue, with special rates for our guests."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Taj Lake Palace",
                copy: "A floating marble palace in the middle of Lake Pichola — fit for royalty.",
                rating: "5★",
              },
              {
                name: "The Leela Palace",
                copy: "Modern luxury with sweeping lake views and an award-winning spa.",
                rating: "5★",
              },
              {
                name: "Fateh Garh",
                copy: "A heritage eco-hotel on a hilltop, perfect for quieter mornings.",
                rating: "4★",
              },
            ].map((h, i) => (
              <motion.div
                key={h.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group rounded-2xl bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="flex items-start justify-between">
                  <h4 className="font-romantic text-3xl text-burgundy-800">
                    {h.name}
                  </h4>
                  <span className="rounded-full bg-champagne-500/20 px-3 py-1 font-display text-[10px] uppercase tracking-[0.3em] text-burgundy-700">
                    {h.rating}
                  </span>
                </div>
                <p className="mt-4 font-sans text-sm leading-relaxed text-elegantblack-700/75">
                  {h.copy}
                </p>
                <a
                  href="#"
                  className="mt-6 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.3em] text-burgundy-600 transition hover:text-burgundy-800"
                >
                  Reserve a room
                  <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Info({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full bg-burgundy-800 text-champagne-300">
        <Icon size={14} />
      </span>
      <div>
        <p className="font-display text-[10px] uppercase tracking-[0.3em] text-[#2d220b]">
          {label}
        </p>
        <p className="mt-1 font-display text-sm text-[#2d220b]">{value}</p>
      </div>
    </div>
  );
}
