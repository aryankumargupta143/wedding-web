import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  Camera,
} from "lucide-react";
import { FormEvent, useState } from "react";
import PageHero from "../components/shared/PageHero";
import SectionHeader from "../components/shared/SectionHeader";
import { CONTACT_EMAIL, COUPLE, VENUE } from "../utils/site";
import { cn } from "../utils/cn";
import { sendFormToEmail } from "../utils/form-submission";

/**
 * Contact page — direct contact details and a concierge form.
 */
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", topic: "General", message: "" });
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);

    try {
      await sendFormToEmail({
        recipient: CONTACT_EMAIL,
        subject: `New wedding website message from ${form.name}`,
        payload: {
          form: "Contact",
          name: form.name,
          email: form.email,
          topic: form.topic,
          message: form.message,
        },
      });
      setSent(true);
      setForm({ name: "", email: "", topic: "General", message: "" });
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Your message could not be sent right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Reach Out"
        title="Contact"
        subtitle="Whether it's a question about travel, a special request, or simply a hello — we'd love to hear from you."
        image="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="relative bg-ivory-100 py-32">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-champagne-500/30 blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-1/4 h-96 w-96 rounded-full bg-rosegold-400/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="Get in Touch"
            title="The Concierge"
            subtitle="Our wedding concierge is here to make your journey comfortable, joyous, and entirely stress-free."
          />

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              {[
                {
                  icon: Phone,
                  title: "Call the Concierge",
                  copy: "+91 98100 00000",
                  hint: "Available 9 AM – 9 PM IST, every day",
                },
                {
                  icon: Mail,
                  title: "Email Us",
                  copy: CONTACT_EMAIL,
                  hint: "We respond within 24 hours",
                },
                {
                  icon: MapPin,
                  title: "The Venue",
                  copy: VENUE.name,
                  hint: VENUE.address,
                },
                {
                  icon: Sparkles,
                  title: "Follow Along",
                  copy: "@aroyalcelebration",
                  hint: "Live updates throughout the festivities",
                },
                {
                  icon: Camera,
                  title: "Share Your Photos",
                  copy: "Tag every moment",
                  hint: `#ARoyalCelebration`,
                },
              ].map((c, i) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="group flex items-start gap-5 rounded-2xl border border-champagne-500/30 bg-white p-6 transition hover:border-burgundy-600 hover:shadow-xl"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-burgundy-700 text-champagne-200 transition group-hover:bg-burgundy-600">
                    <c.icon size={16} />
                  </span>
                  <div>
                    <p className="font-display text-[11px] uppercase tracking-[0.4em] text-burgundy-600">
                      {c.title}
                    </p>
                    <p className="mt-1 font-romantic text-3xl text-burgundy-800">
                      {c.copy}
                    </p>
                    <p className="mt-1 font-display text-xs italic text-elegantblack-700/65">
                      {c.hint}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.form
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              onSubmit={submit}
              className="glass relative overflow-hidden rounded-3xl bg-white p-8 md:p-12 lg:col-span-7"
              style={{
                boxShadow:
                  "0 30px 80px -30px rgba(77,18,35,0.3), inset 0 1px 0 rgba(255,255,255,0.7)",
              }}
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-champagne-500/30 blur-3xl" />
              <p className="font-display text-[11px] uppercase tracking-[0.4em] text-burgundy-600">
                Send a message
              </p>
              <h3 className="mt-2 font-romantic text-4xl text-burgundy-800 sm:text-5xl">
                We'd love to hear from you
              </h3>

              <div className="mt-10 grid gap-5 md:grid-cols-2">
                <Field label="Your name">
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className={inputCls}
                    placeholder="Ananya Kapoor"
                  />
                </Field>
                <Field label="Email">
                  <input
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    type="email"
                    className={inputCls}
                    placeholder="you@example.com"
                  />
                </Field>
                <Field label="What is this about?">
                  <select
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className={inputCls}
                  >
                    <option>General</option>
                    <option>Travel & accommodation</option>
                    <option>RSVP question</option>
                    <option>Press & media</option>
                    <option>Just to say hello</option>
                  </select>
                </Field>
                <div className="md:col-span-2">
                  <Field label="Your message">
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={5}
                      required
                      className={cn(inputCls, "resize-none")}
                      placeholder="Tell us how we can help..."
                    />
                  </Field>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center gap-3 rounded-full bg-burgundy-700 px-8 py-3.5 font-display text-xs uppercase tracking-[0.4em] text-champagne-100 transition hover:bg-burgundy-600"
                >
                  {isSubmitting ? "Sending..." : sent ? "Sent · thank you!" : "Send message"}
                  {!sent && !isSubmitting && <Send size={14} className="transition group-hover:translate-x-1" />}
                  {sent && <Sparkles size={14} />}
                </button>
                <p className="font-display text-[10px] uppercase tracking-[0.3em] text-elegantblack-700/60">
                  We'll respond within 24 hours · {COUPLE.monogram}
                </p>
              </div>
              {submitError && (
                <p className="mt-4 font-display text-sm text-burgundy-600">
                  {submitError}
                </p>
              )}
            </motion.form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-elegantblack-900 py-32 text-champagne-100">
        <div className="mx-auto max-w-5xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="Frequently Asked"
            title="A few things you might want to know"
            theme="dark"
          />

          <div className="mt-16 space-y-4">
            {[
              {
                q: "What is the dress code for each ceremony?",
                a: "Each event has a suggested color palette — from sunshine yellow for the mehndi to royal reds and golds for the wedding. Detailed notes are in your invitation folder and our concierge is happy to advise.",
              },
              {
                q: "Are children welcome?",
                a: "Absolutely. The palace has dedicated children's activities during the ceremonies, and our team has curated a kid-friendly menu for every meal.",
              },
              {
                q: "Will there be transportation from the hotels?",
                a: "Yes — complimentary shuttles will run between our partner hotels and the venue for every ceremony. The schedule is in your welcome kit.",
              },
              {
                q: "Can I bring a plus-one?",
                a: "Please mention it in your RSVP so we can prepare an extra seat at the table and a place at the mandap.",
              },
              {
                q: "Will the event be live-streamed?",
                a: "Yes — the wedding ceremony will be live-streamed for family and friends who cannot travel. The link will be shared a day before.",
              },
            ].map((faq, i) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Clock size={32} className="mx-auto text-burgundy-600" />
          <p className="mt-6 font-display text-[11px] uppercase tracking-[0.5em] text-burgundy-600">
            Mark your calendar
          </p>
          <h3 className="mt-3 font-romantic text-5xl leading-none text-burgundy-800 sm:text-7xl md:text-9xl">
            {VENUE.city}
          </h3>
          <p className="mt-4 font-display text-xl italic text-elegantblack-700/80">
            25 — 28 November 2026
          </p>
          <a
            href="#"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-burgundy-700 px-9 py-4 font-display text-xs uppercase tracking-[0.4em] text-champagne-100 transition hover:bg-burgundy-600 hover:shadow-2xl"
          >
            Add to calendar
            <ArrowRight size={14} />
          </a>
        </div>
      </section>
    </>
  );
}

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="glass-dark rounded-2xl"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-6 px-8 py-6 text-left"
      >
        <p className="font-display text-lg text-champagne-100 md:text-xl">{q}</p>
        <span
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full border border-champagne-300/30 transition",
            open ? "bg-champagne-300 text-burgundy-900" : "text-champagne-200"
          )}
        >
          <MessageCircle size={14} />
        </span>
      </button>
      <div
        className={cn(
          "grid transition-all duration-500",
          open ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <p className="px-8 font-sans text-sm leading-relaxed text-champagne-100/75">
            {a}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

const inputCls =
  "w-full rounded-2xl border border-champagne-500/40 bg-ivory-50 px-5 py-3.5 font-display text-sm text-elegantblack-900 placeholder:text-elegantblack-700/40 transition focus:border-burgundy-600 focus:outline-none focus:ring-2 focus:ring-burgundy-600/10";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 font-display text-[11px] uppercase tracking-[0.3em] text-burgundy-600">
        {label}
      </p>
      {children}
    </div>
  );
}
