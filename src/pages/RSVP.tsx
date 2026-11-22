import { motion } from "framer-motion";
import {
  Check,
  Heart,
  Mail,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";
import { useState } from "react";
import PageHero from "../components/shared/PageHero";
import SectionHeader from "../components/shared/SectionHeader";
import { COUPLE, CONTACT_EMAIL, WEDDING } from "../utils/site";
import { cn } from "../utils/cn";
import { sendFormToEmail } from "../utils/form-submission";

const EVENTS = [
  { id: "mehndi", label: "Mehndi · 25 Nov" },
  { id: "sangeet", label: "Sangeet · 26 Nov" },
  { id: "haldi", label: "Haldi · 27 Nov" },
  { id: "wedding", label: "Wedding · 28 Nov" },
];

const DIETS = ["No preference", "Vegetarian", "Vegan", "Jain", "Gluten-free"];

interface FormState {
  name: string;
  email: string;
  phone: string;
  attending: "yes" | "no" | "";
  events: string[];
  guests: number | "";
  diet: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  attending: "",
  events: [],
  guests: 1,
  diet: "No preference",
  message: "",
};

/**
 * RSVP page with elegant form, validation, and a success animation.
 */
export default function RSVP() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = "Please share your name.";
    if (!form.email.trim()) e.email = "An email helps us reach you.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      e.email = "That email address looks incomplete.";
    if (!form.attending) e.attending = "Please let us know either way.";
    if (form.attending === "yes" && form.events.length === 0)
      e.events = "Please select at least one ceremony.";
    if (form.guests === "" || form.guests < 1 || form.guests > 6)
      e.guests = "Please enter 1 to 6 guests.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await sendFormToEmail({
        recipient: CONTACT_EMAIL,
        subject: `New RSVP from ${form.name}`,
        payload: {
          form: "Wedding RSVP",
          name: form.name,
          email: form.email,
          phone: form.phone || "Not provided",
          attending: form.attending === "yes" ? "Yes" : "No",
          events: form.events.map((eventId) => EVENTS.find((event) => event.id === eventId)?.label || eventId),
          guests: form.guests || 1,
          diet: form.attending === "yes" ? form.diet : "Not attending",
          message: form.message || "No message",
        },
      });
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Your RSVP could not be sent right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="The Most Important Thing"
        title="RSVP"
        subtitle="Your presence is the most precious gift. Kindly respond by the 15th of October."
        image="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2400&q=80"
      />

      {/* Form section */}
      <section className="relative overflow-hidden bg-ivory-100 py-32">
        <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-champagne-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-rosegold-400/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="Send Your Blessings"
            title={submitted ? "With gratitude" : "We would be honored"}
            subtitle={
              submitted
                ? `Thank you, ${form.name.split(" ")[0]}. Your response has been received with love.`
                : `Whether you're near or far, your blessings mean the world to ${COUPLE.bride.first} & ${COUPLE.groom.first}.`
            }
          />

          {!submitted ? (
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              onSubmit={onSubmit}
              className="glass mt-16 mx-auto max-w-4xl rounded-3xl bg-white p-6 sm:rounded-[2.5rem] sm:p-8 md:p-14"
              style={{
                boxShadow:
                  "0 30px 80px -30px rgba(77,18,35,0.3), inset 0 1px 0 rgba(255,255,255,0.7)",
              }}
              noValidate
            >
              {/* Attending */}
              <div className="mb-12">
                <h3 className="font-display text-[11px] uppercase tracking-[0.4em] text-burgundy-600">
                  Will you be joining us?
                </h3>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {(["yes", "no"] as const).map((v) => (
                    <button
                      type="button"
                      key={v}
                      onClick={() => setForm({ ...form, attending: v })}
                      className={cn(
                        "group relative rounded-2xl border-2 p-6 text-left transition-all",
                        form.attending === v
                          ? "border-burgundy-600 bg-burgundy-700 text-champagne-100 shadow-2xl"
                          : "border-champagne-500/40 bg-white text-elegantblack-800 hover:border-burgundy-600"
                      )}
                    >
                      <span
                        className={cn(
                          "mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full",
                          form.attending === v
                            ? "bg-champagne-300 text-burgundy-800"
                            : "bg-champagne-500/20 text-burgundy-600"
                        )}
                      >
                        {v === "yes" ? <Heart size={16} fill="currentColor" /> : <Mail size={16} />}
                      </span>
                      <p className="font-romantic text-3xl">
                        {v === "yes" ? "Joyfully accept" : "Regretfully decline"}
                      </p>
                      <p className={cn("mt-2 text-xs", form.attending === v ? "text-champagne-200/80" : "text-elegantblack-700/60")}>
                        {v === "yes"
                          ? "We cannot wait to celebrate with you."
                          : "Your blessings will be with us in spirit."}
                      </p>
                    </button>
                  ))}
                </div>
                {errors.attending && (
                  <p className="mt-3 font-display text-xs text-burgundy-600">{errors.attending}</p>
                )}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Field label="Your full name" error={errors.name}>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ananya Kapoor"
                    className={inputCls}
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className={inputCls}
                  />
                </Field>
                <Field label="Phone (optional)">
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 ..."
                    className={inputCls}
                  />
                </Field>
                <Field label="Number of guests" hint="Including yourself" error={errors.guests}>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={form.guests}
                    onChange={(e) => {
                      const value = e.target.value;
                      setForm({ ...form, guests: value === "" ? "" : Number(value) });
                    }}
                    className={inputCls}
                  />
                </Field>
              </div>

              {/* Events */}
              {form.attending === "yes" && (
                <div className="mt-12">
                  <h3 className="font-display text-[11px] uppercase tracking-[0.4em] text-burgundy-600">
                    Which ceremonies will you attend?
                  </h3>
                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    {EVENTS.map((ev) => {
                      const checked = form.events.includes(ev.id);
                      return (
                        <label
                          key={ev.id}
                          className={cn(
                            "flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition-all",
                            checked
                              ? "border-burgundy-600 bg-burgundy-700/5"
                              : "border-champagne-500/40 hover:border-champagne-500"
                          )}
                        >
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={checked}
                            onChange={() =>
                              setForm({
                                ...form,
                                events: checked
                                  ? form.events.filter((x) => x !== ev.id)
                                  : [...form.events, ev.id],
                              })
                            }
                          />
                          <span
                            className={cn(
                              "flex h-8 w-8 items-center justify-center rounded-full border-2",
                              checked
                                ? "border-burgundy-600 bg-burgundy-600 text-champagne-100"
                                : "border-champagne-500/50 text-transparent"
                            )}
                          >
                            <Check size={14} />
                          </span>
                          <span className="font-display text-sm text-elegantblack-800">
                            {ev.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.events && (
                    <p className="mt-3 font-display text-xs text-burgundy-600">{errors.events}</p>
                  )}
                </div>
              )}

              {/* Dietary */}
              {form.attending === "yes" && (
                <div className="mt-12 grid gap-6 md:grid-cols-2">
                  <Field label="Dietary preference">
                    <select
                      value={form.diet}
                      onChange={(e) => setForm({ ...form, diet: e.target.value })}
                      className={inputCls}
                    >
                      {DIETS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <div className="flex items-end">
                    <p className="flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.3em] text-burgundy-600">
                      <Utensils size={14} />
                      Our chefs will craft a menu that honors every preference.
                    </p>
                  </div>
                </div>
              )}

              <Field label="A note for the couple" className="mt-12">
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  placeholder="Share a wish, a memory, or a blessing..."
                  className={cn(inputCls, "resize-none")}
                />
              </Field>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center gap-3 rounded-full bg-burgundy-700 px-9 py-4 font-display text-xs uppercase tracking-[0.4em] text-champagne-100 transition hover:bg-burgundy-600 hover:shadow-2xl"
                >
                  {isSubmitting ? "Sending..." : "Send with love"}
                  <Heart size={14} fill="currentColor" />
                </button>
                <p className="font-display text-[10px] uppercase tracking-[0.3em] text-elegantblack-700/60">
                  RSVP by 15 October 2026
                </p>
              </div>
              {submitError && (
                <p className="mt-4 font-display text-sm text-burgundy-600">
                  {submitError}
                </p>
              )}
            </motion.form>
          ) : (
            <SuccessPanel form={form} reset={() => { setForm(initialForm); setSubmitted(false); }} />
          )}
        </div>
      </section>

      {/* Reminder strip */}
      <section className="bg-burgundy-800 py-20 text-champagne-100">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 text-center md:grid-cols-3 md:px-12">
          {[
            { icon: Heart, title: "Forever begins", value: WEDDING.dateString },
            { icon: Users, title: "Together with", value: "Family & friends" },
            { icon: Sparkles, title: "In the city of", value: "Lakes & palaces" },
          ].map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="border border-champagne-300/15 rounded-2xl p-8 backdrop-blur-md bg-elegantblack-900/30"
            >
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-champagne-300 text-burgundy-800">
                <r.icon size={18} />
              </span>
              <p className="font-display text-[11px] uppercase tracking-[0.4em] text-champagne-300">
                {r.title}
              </p>
              <p className="mt-3 font-romantic text-3xl text-champagne-100">
                {r.value}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

const inputCls =
  "w-full rounded-2xl border border-champagne-500/40 bg-white px-5 py-4 font-display text-sm text-elegantblack-900 placeholder:text-elegantblack-700/40 transition focus:border-burgundy-600 focus:outline-none focus:ring-2 focus:ring-burgundy-600/10";

function Field({
  label,
  hint,
  error,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-end justify-between">
        <p className="font-display text-[11px] uppercase tracking-[0.3em] text-burgundy-600">
          {label}
        </p>
        {hint && (
          <p className="font-display text-[10px] uppercase tracking-[0.2em] text-elegantblack-700/50">
            {hint}
          </p>
        )}
      </div>
      {children}
      {error && <p className="mt-2 font-display text-xs text-burgundy-600">{error}</p>}
    </div>
  );
}

function SuccessPanel({
  form,
  reset,
}: {
  form: FormState;
  reset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
      className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl bg-gradient-to-br from-burgundy-700 via-burgundy-800 to-elegantblack-900 p-7 text-center text-champagne-100 sm:rounded-[2.5rem] sm:p-12 md:p-16"
      style={{
        boxShadow:
          "0 30px 80px -20px rgba(77,18,35,0.6), inset 0 1px 0 rgba(245,230,200,0.15)",
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(217,184,122,0.25),transparent_60%)]" />

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-champagne-500 to-rosegold-400 text-burgundy-900"
      >
        <Heart size={32} fill="currentColor" />
        <motion.span
          className="absolute inset-0 rounded-full border border-champagne-300/40"
          animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
      </motion.div>

      <p className="relative mt-8 font-display text-[11px] uppercase tracking-[0.5em] text-champagne-300">
        Namaste · शुभ विवाह
      </p>
      <h3 className="relative mt-3 font-romantic text-5xl sm:text-7xl md:text-8xl">
        Thank you
      </h3>
      <p className="relative mx-auto mt-4 max-w-xl font-display text-base italic leading-relaxed text-champagne-100/85">
        Your response has been received. We'll be in touch with more details
        about travel, accommodation, and your seat at the mandap. Until then,
        know that you are loved, missed, and deeply missed.
      </p>

      <div className="relative mt-10 grid grid-cols-2 gap-4 text-left md:grid-cols-4">
        <Stat label="Guest" value={form.name.split(" ")[0] || "—"} />
        <Stat label="Status" value={form.attending === "yes" ? "Joining us" : "In spirit"} />
        <Stat label="Events" value={String(form.events.length || "—")} />
        <Stat label="Guests" value={String(form.guests)} />
      </div>

      <button
        onClick={reset}
        className="relative mt-10 inline-flex items-center gap-2 rounded-full border border-champagne-300/40 px-7 py-3 font-display text-[11px] uppercase tracking-[0.3em] text-champagne-100 transition hover:bg-champagne-300/10"
      >
        Send another response
      </button>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-champagne-300/15 bg-elegantblack-900/40 p-4">
      <p className="font-display text-[10px] uppercase tracking-[0.3em] text-champagne-300/70">
        {label}
      </p>
      <p className="mt-2 font-romantic text-2xl text-champagne-100">{value}</p>
    </div>
  );
}
