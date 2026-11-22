import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Plus, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import PageHero from "../components/shared/PageHero";
import SectionHeader from "../components/shared/SectionHeader";
import { CONTACT_EMAIL, COUPLE } from "../utils/site";
import { cn } from "../utils/cn";
import { sendFormToEmail } from "../utils/form-submission";

const SEED = [
  {
    name: "Ananya Kapoor",
    relation: "Sister of the Bride",
    message:
      "My dearest Nibhi — watching you grow into the woman who would inspire a love like this has been the greatest privilege of my life. Ashu, welcome to the family that has loved her since the day she was born.",
    time: "2 days ago",
    likes: 124,
  },
  {
    name: "Vikram Gupta",
    relation: "Father of the Bride",
    message:
      "From the moment I held you, my princess, I prayed for a love that would honor you. Ashu, you have my blessing, my trust, and my daughter. Take care of her. Dance with her. Always.",
    time: "3 days ago",
    likes: 286,
  },
  {
    name: "Kabir Gupta",
    relation: "Brother of the Groom",
    message:
      "Bhai, I've watched you search for 'the one' in every coffee shop, every bookshop, every wrong date. Then Nibhi walked in and you just... knew. I've never seen you this happy. Here's to forever, you two.",
    time: "5 days ago",
    likes: 198,
  },
  {
    name: "Mrs. Meera Gupta",
    relation: "Mother of the Groom",
    message:
      "Nibhi, my dear daughter-to-be. Thank you for choosing our son, for choosing our family. Your warmth has already filled our home, and I cannot wait to welcome you properly at the mandap.",
    time: "1 week ago",
    likes: 312,
  },
  {
    name: "Arjun Gupta",
    relation: "Brother of the Bride",
    message:
      "Nibhi, you've stolen my chocolate, my hoodies, and my room for 26 years. Now you're stealing my favorite human — Ashu, you're alright. Just remember: I know where you live.",
    time: "1 week ago",
    likes: 167,
  },
  {
    name: "Naina Gupta",
    relation: "Sister of the Groom",
    message:
      "Ashu, you've been my partner in crime forever. I'm so excited to share my best friend with you, Nibhi. Welcome to the Gupta madness. We've saved you a seat at the chaos table.",
    time: "2 weeks ago",
    likes: 142,
  },
];

interface Wish {
  name: string;
  relation: string;
  message: string;
  time: string;
  likes: number;
}

/**
 * Wishes wall — guests can leave messages of love for the couple.
 */
export default function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>(SEED);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitError("");
    setIsSubmitting(true);

    const wish = {
      name: name.trim() || "An Anonymous Well-Wisher",
      relation: relation.trim() || "Friend",
      message: message.trim(),
      time: "Just now",
      likes: 0,
    };

    try {
      await sendFormToEmail({
        recipient: CONTACT_EMAIL,
        subject: `New wedding wish from ${wish.name}`,
        payload: {
          form: "Wishes Wall",
          name: wish.name,
          relation: wish.relation,
          message: wish.message,
        },
      });
      setWishes([wish, ...wishes]);
      setMessage("");
      setName("");
      setRelation("");
      setOpen(false);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Your wish could not be sent right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Words of Love"
        title="The Wishes Wall"
        subtitle={`Leave a message, a memory, or a blessing for ${COUPLE.bride.first} & ${COUPLE.groom.first}. Every wish will be read aloud at the reception.`}
        image="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="relative overflow-hidden bg-ivory-100 py-32">
        <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-champagne-500/30 blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-1/4 h-96 w-96 rounded-full bg-rosegold-400/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="From the Hearts of Those We Love"
            title="Their messages"
            subtitle="Hover over a card to unveil the warmth within. Tap the heart to send a silent blessing."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {wishes.map((w, i) => (
                <motion.div
                  key={w.message + i}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6 }}
                  className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl sm:p-8"
                >
                  <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-champagne-500/20 blur-2xl transition group-hover:bg-rosegold-400/30" />
                  <div className="relative">
                    <div className="mb-5 flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-champagne-500 via-rosegold-400 to-burgundy-600 font-romantic text-2xl text-burgundy-900">
                        {w.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-display text-base text-burgundy-800">{w.name}</h4>
                        <p className="font-display text-[10px] uppercase tracking-[0.3em] text-burgundy-600/80">
                          {w.relation}
                        </p>
                      </div>
                    </div>
                    <p className="font-display text-base italic leading-relaxed text-elegantblack-800/90">
                      "{w.message}"
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-champagne-500/30 pt-4">
                      <p className="font-display text-[10px] uppercase tracking-[0.3em] text-elegantblack-700/50">
                        {w.time}
                      </p>
                      <WishHeart
                        likes={w.likes}
                        onLike={() => {
                          setWishes((prev) =>
                            prev.map((p, idx) =>
                              idx === i ? { ...p, likes: p.likes + 1 } : p
                            )
                          );
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-16 text-center">
            <motion.button
              onClick={() => setOpen((v) => !v)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-3 rounded-full bg-burgundy-700 px-9 py-4 font-display text-xs uppercase tracking-[0.4em] text-champagne-100 transition hover:bg-burgundy-600 hover:shadow-2xl"
            >
              {open ? "Close" : "Leave a wish"}
              {open ? <MessageCircle size={14} /> : <Plus size={14} />}
            </motion.button>
          </div>

          <AnimatePresence>
            {open && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
                onSubmit={submit}
                className="glass mt-10 mx-auto max-w-2xl overflow-hidden rounded-3xl bg-white p-6 sm:p-8 md:p-10"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Your name">
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ananya Kapoor"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="How you know them">
                    <input
                      value={relation}
                      onChange={(e) => setRelation(e.target.value)}
                      placeholder="Sister of the Bride"
                      className={inputCls}
                    />
                  </Field>
                </div>
                <div className="mt-4">
                  <Field label="Your message">
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={5}
                      placeholder="Share a memory, a blessing, or a wish..."
                      className={cn(inputCls, "resize-none")}
                    />
                  </Field>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-3 rounded-full bg-burgundy-700 px-7 py-3 font-display text-xs uppercase tracking-[0.3em] text-champagne-100 transition hover:bg-burgundy-600"
                  >
                    {isSubmitting ? "Sending..." : "Send the wish"}
                    <Send size={14} />
                  </button>
                  <p className="font-display text-[10px] uppercase tracking-[0.3em] text-elegantblack-700/60">
                    Your wish will appear on the wall instantly.
                  </p>
                </div>
                {submitError && (
                  <p className="mt-4 font-display text-sm text-burgundy-600">
                    {submitError}
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}

const inputCls =
  "w-full rounded-2xl border border-champagne-500/40 bg-ivory-50 px-5 py-3 font-display text-sm text-elegantblack-900 placeholder:text-elegantblack-700/40 transition focus:border-burgundy-600 focus:outline-none focus:ring-2 focus:ring-burgundy-600/10";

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

function WishHeart({ likes, onLike }: { likes: number; onLike: () => void }) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(likes);

  return (
    <button
      onClick={() => {
        setLiked((v) => !v);
        setCount((c) => c + (liked ? -1 : 1));
        onLike();
      }}
      className="flex items-center gap-2"
    >
      <motion.span
        animate={liked ? { scale: [1, 1.4, 1] } : {}}
        transition={{ duration: 0.4 }}
      >
        <Heart
          size={16}
          className={liked ? "text-rosegold-500" : "text-burgundy-600"}
          fill={liked ? "currentColor" : "none"}
        />
      </motion.span>
      <span className="font-display text-[11px] uppercase tracking-[0.2em] text-burgundy-600">
        {count}
      </span>
    </button>
  );
}
