import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Camera, Sparkles } from "lucide-react";
import { COUPLE, VENUE } from "../../utils/site";

/**
 * Elegant multi-column footer with monogram, contact details and final CTA.
 */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-elegantblack-900 via-burgundy-800 to-elegantblack-900 text-champagne-100">
      {/* Decorative ornaments */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne-500 to-transparent opacity-40" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[120%] -translate-x-1/2 rounded-[60%] bg-burgundy-700/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-[11px] uppercase tracking-[0.5em] text-champagne-300">
              A Royal Celebration
            </p>
            <p className="mt-3 font-romantic text-6xl text-champagne-200 sm:text-7xl md:text-8xl">
              {COUPLE.monogram}
            </p>
            <p className="mt-6 max-w-md font-display text-base italic leading-relaxed text-champagne-100/80">
              "Two souls, one journey, witnessed under a thousand stars and a
              single blessing."
            </p>
            <div className="mt-8 flex items-center gap-3">
              {[Camera, Sparkles].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne-300/30 text-champagne-200 transition hover:border-champagne-300 hover:bg-burgundy-700"
                  aria-label="Social link"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-3">
            <h3 className="font-display text-[11px] uppercase tracking-[0.4em] text-champagne-300">
              Explore
            </h3>
            <ul className="space-y-3 font-display text-sm text-champagne-100/75">
              {[
                ["Our Story", "/our-story"],
                ["Bride & Groom", "/bride-groom"],
                ["Events", "/events"],
                ["Gallery", "/gallery"],
                ["Venue", "/venue"],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="group flex items-center gap-2 transition hover:text-champagne-200"
                  >
                    <span className="h-px w-4 bg-champagne-500/60 transition-all group-hover:w-8" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <h3 className="font-display text-[11px] uppercase tracking-[0.4em] text-champagne-300">
              Reach Us
            </h3>
            <ul className="space-y-4 text-sm text-champagne-100/80">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 text-champagne-300" />
                <div>
                  <p className="font-display">{VENUE.name}</p>
                  <p className="font-sans text-champagne-100/60">{VENUE.address}</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-champagne-300" />
                <span>+91 98100 00000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-champagne-300" />
                <span className="break-all">celebrate@aroyalcelebration.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-champagne-300/15 pt-8 md:flex-row">
          <p className="text-center font-display text-xs uppercase tracking-[0.3em] text-champagne-100/50">
            © 2026 {COUPLE.bride.full} & {COUPLE.groom.full}. All ceremonies reserved.
          </p>
          <p className="font-romantic text-2xl text-champagne-300/70">
            Made with eternal love · {COUPLE.hashtag}
          </p>
        </div>
      </div>
    </footer>
  );
}
