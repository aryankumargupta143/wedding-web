import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { COUPLE } from "../../utils/site";
import { cn } from "../../utils/cn";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "Our Story", path: "/our-story" },
  { label: "Bride & Groom", path: "/bride-groom" },
  { label: "Events", path: "/events" },
  { label: "Gallery", path: "/gallery" },
  { label: "Venue", path: "/venue" },
  { label: "RSVP", path: "/rsvp" },
  { label: "Family", path: "/family" },
  { label: "Wishes", path: "/wishes" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-all duration-500",
          scrolled
            ? "bg-ivory-50/80 backdrop-blur-xl border-b border-champagne-500/20"
            : "bg-elegantblack-900/25 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          {/* <Link to="/" className="group flex items-center gap-3" data-cursor="hover">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-champagne-500 via-rosegold-400 to-burgundy-600 text-champagne-100 shadow-lg">
              <Heart size={16} fill="currentColor" />
              <span className="absolute inset-0 rounded-full border border-champagne-300/40" />
            </span>
            <div className="leading-none">
              <p
                className={cn(
                  "font-display text-[10px] uppercase tracking-[0.4em] transition-colors",
                  scrolled ? "text-burgundy-600" : "text-champagne-200"
                )}
              >
                A Royal Celebration
              </p>
              <p
                className={cn(
                  "font-romantic text-xl transition-colors",
                  scrolled
                    ? "text-burgundy-700 group-hover:text-burgundy-500"
                    : "text-champagne-100 group-hover:text-champagne-300"
                )}
              >
                {COUPLE.monogram}
              </p>
            </div>
          </Link> */}

          {/* Compact brand — mobile only */}
          <Link
            to="/"
            className="group flex items-center gap-2 lg:hidden"
            aria-label="A Royal Celebration — home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-champagne-500 via-rosegold-400 to-burgundy-600 text-champagne-100 shadow-lg">
              <Heart size={14} fill="currentColor" />
            </span>
            <span
              className={cn(
                "font-romantic text-2xl leading-none transition-colors",
                scrolled ? "text-burgundy-700" : "text-champagne-100"
              )}
            >
              {COUPLE.monogram}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item, i) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  data-cursor="hover"
                  className={cn(
                    "relative px-4 py-2 font-display text-[11px] uppercase tracking-[0.32em] transition-colors",
                    scrolled
                      ? isActive
                        ? "text-burgundy-700"
                        : "text-elegantblack-700 hover:text-burgundy-600"
                      : isActive
                        ? "text-champagne-100"
                        : "text-champagne-100/80 hover:text-champagne-200"
                  )}
                >
                  <motion.span
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.6 + i * 0.04 }}
                  >
                    {item.label}
                  </motion.span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className={cn(
                        "absolute inset-x-3 bottom-1 h-px bg-gradient-to-r from-transparent to-transparent",
                        scrolled ? "via-burgundy-500" : "via-champagne-300"
                      )}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <Link
            to="/rsvp"
            className={cn(
              "hidden items-center gap-2 rounded-full border px-5 py-2 font-display text-[11px] uppercase tracking-[0.3em] transition-all lg:inline-flex",
              scrolled
                ? "border-champagne-500/40 bg-champagne-500/10 text-burgundy-700 hover:bg-burgundy-700 hover:text-champagne-200"
                : "border-champagne-300/40 bg-elegantblack-900/30 text-champagne-100 hover:bg-champagne-300/15"
            )}
          >
            RSVP
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-burgundy-700/95 text-champagne-200 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-elegantblack-900/70 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="absolute right-0 top-0 flex h-full w-80 max-w-[88%] flex-col overflow-y-auto overscroll-contain bg-gradient-to-b from-burgundy-800 via-burgundy-700 to-elegantblack-900 p-6 text-champagne-100 sm:p-8"
            >
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="font-romantic text-3xl text-champagne-300">
                    {COUPLE.monogram}
                  </p>
                  <p className="font-display text-[10px] uppercase tracking-[0.4em] text-champagne-300/60">
                    A Royal Celebration
                  </p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-champagne-300/30 p-2"
                  aria-label="Close menu"
                >
                  <X size={16} />
                </button>
              </div>

              <nav className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.04 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "group flex items-center justify-between border-b border-champagne-300/10 py-3.5 font-display text-[13px] uppercase tracking-[0.25em] sm:py-4 sm:text-sm sm:tracking-[0.3em]",
                        pathname === item.path
                          ? "text-champagne-200"
                          : "text-champagne-100/70 hover:text-champagne-200"
                      )}
                    >
                      {item.label}
                      <span className="h-1 w-1 rounded-full bg-champagne-400 opacity-0 transition group-hover:opacity-100" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto space-y-4 pt-10">
                <Link
                  to="/rsvp"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center rounded-full bg-champagne-300 px-6 py-3 font-display text-xs uppercase tracking-[0.4em] text-burgundy-800"
                >
                  Send your blessings
                </Link>
                <p className="text-center font-romantic text-2xl text-champagne-300/80">
                  Save the date · 28.11.2026
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
