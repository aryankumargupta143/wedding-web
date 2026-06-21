import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Camera, X, ZoomIn } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import PageHero from "../components/shared/PageHero";
import SectionHeader from "../components/shared/SectionHeader";

interface GalleryItem {
  src: string;
  alt: string;
  span?: "tall" | "wide" | "square";
  category: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=80", alt: "Couple walking", span: "wide", category: "Couple" },
  { src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1400&q=80", alt: "Wedding details", category: "Details" },
  { src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=1400&q=80", alt: "The groom's portrait", span: "tall", category: "Portraits" },
  { src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80", alt: "The bride's portrait", span: "tall", category: "Portraits" },
  { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80", alt: "Sangeet celebration", span: "wide", category: "Ceremonies" },
  { src: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1400&q=80", alt: "Candid moment", category: "Candid" },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80", alt: "The proposal", category: "Couple" },
  { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=80", alt: "Wedding altar", span: "wide", category: "Ceremonies" },
  { src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1400&q=80", alt: "Celebration", category: "Ceremonies" },
  { src: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1400&q=80", alt: "Mehndi art", category: "Details" },
  { src: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1400&q=80", alt: "Haldi ceremony", category: "Ceremonies" },
  { src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1400&q=80", alt: "Letters", category: "Couple" },
  { src: "https://images.unsplash.com/photo-1583939419290-ca7a04f20c0a?auto=format&fit=crop&w=1400&q=80", alt: "Detail shot", category: "Details" },
  { src: "https://images.unsplash.com/photo-1606490195796-303dbc3a4643?auto=format&fit=crop&w=1400&q=80", alt: "Bouquet", category: "Details" },
  { src: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=1400&q=80", alt: "Bride laughing", category: "Portraits" },
];

const CATEGORIES = ["All", "Couple", "Ceremonies", "Portraits", "Details", "Candid"];

/**
 * Premium masonry gallery with lightbox + smooth filtering.
 */
export default function Gallery() {
  const [active, setActive] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      active === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((g) => g.category === active),
    [active]
  );

  // Lightbox navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === "ArrowLeft")
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, filtered.length]);

  return (
    <>
      <PageHero
        eyebrow="A Glimpse"
        title="The Gallery"
        subtitle="Captured by friends, family, and a few stolen moments."
        image="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=2400&q=80"
      />

      <section className="relative bg-ivory-100 py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <SectionHeader
            eyebrow="Moments · Frozen in Gold"
            title="Moments to keep"
            subtitle="A curated collection of the most cherished memories leading up to the big day."
          />

          {/* Filter */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`group relative rounded-full border px-5 py-2 font-display text-[11px] uppercase tracking-[0.3em] transition-all ${
                  active === c
                    ? "border-burgundy-600 bg-burgundy-700 text-champagne-100"
                    : "border-champagne-500/40 text-elegantblack-800 hover:border-burgundy-600 hover:bg-burgundy-700 hover:text-champagne-100"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Masonry */}
          <motion.div
            layout
            className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3"
          >
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.button
                  key={item.src + active}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, delay: i * 0.04 }}
                  onClick={() => setLightboxIndex(i)}
                  className={`relative mb-5 block w-full overflow-hidden rounded-3xl bg-white shadow-md transition group ${
                    item.span === "tall"
                      ? "aspect-[3/4]"
                      : item.span === "wide"
                      ? "aspect-[5/3] sm:col-span-2"
                      : "aspect-square"
                  } break-inside-avoid`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-champagne-100 opacity-0 transition group-hover:opacity-100">
                    <div>
                      <p className="font-display text-[10px] uppercase tracking-[0.3em] text-champagne-300">
                        {item.category}
                      </p>
                      <p className="font-display text-sm">{item.alt}</p>
                    </div>
                    <span className="rounded-full bg-white/20 p-2 backdrop-blur-md">
                      <ZoomIn size={14} />
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-elegantblack-900/95 p-4 backdrop-blur-md md:p-12"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(null);
              }}
              className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-champagne-300 text-burgundy-900 transition hover:bg-champagne-100"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + filtered.length) % filtered.length
                );
              }}
              className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-champagne-300/40 text-champagne-100 transition hover:bg-champagne-300/10 md:left-8"
              aria-label="Previous"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % filtered.length);
              }}
              className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-champagne-300/40 text-champagne-100 transition hover:bg-champagne-300/10 md:right-8"
              aria-label="Next"
            >
              <ArrowRight size={18} />
            </button>

            <motion.img
              key={filtered[lightboxIndex].src}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[95vw] rounded-2xl object-contain shadow-2xl"
            />
            <p className="absolute bottom-8 left-1/2 -translate-x-1/2 font-display text-center text-sm text-champagne-200">
              <Camera size={12} className="mr-2 inline text-champagne-300" />
              {filtered[lightboxIndex].alt}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
