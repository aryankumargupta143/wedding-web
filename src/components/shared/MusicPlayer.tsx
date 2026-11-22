import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Music, Pause, Volume2, VolumeX } from "lucide-react";
import { MUSIC } from "../../utils/site";

/**
 * Floating music player with romantic instrumental track.
 * Persists playback state and respects user preferences.
 */
export default function MusicPlayer() {
  const playerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Try to autoplay after first user interaction
  useEffect(() => {
    const start = (event: Event) => {
      if (hasInteracted) return;
      if (
        event.target instanceof Node &&
        playerRef.current?.contains(event.target)
      ) {
        return;
      }
      setHasInteracted(true);
      if (audioRef.current) {
        audioRef.current.volume = 0.35;
        audioRef.current.muted = false;
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay blocked — show the player so user can start manually
            setIsOpen(true);
          });
      }
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      window.removeEventListener("scroll", start);
    };
    window.addEventListener("pointerdown", start);
    window.addEventListener("keydown", start);
    window.addEventListener("scroll", start);
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
      window.removeEventListener("scroll", start);
    };
  }, [hasInteracted]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    setHasInteracted(true);

    if (!audioRef.current.paused) {
      audioRef.current.pause();
    } else {
      audioRef.current.volume = 0.35;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !audioRef.current.muted;
    setIsMuted(audioRef.current.muted);
  };

  return (
    <div ref={playerRef} className="fixed bottom-5 right-4 z-[80] sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="glass mb-3 flex max-w-[70vw] items-center gap-2 rounded-full px-3 py-2 sm:max-w-none sm:gap-3 sm:px-4"
          >
            <Music size={14} className="text-burgundy-600" />
            <p className="truncate font-display text-[10px] uppercase tracking-[0.2em] text-elegantblack-800 sm:text-xs sm:tracking-[0.25em]">
              Romantic Suite
            </p>
            <button
              onClick={toggleMute}
              className="ml-1 rounded-full p-1 text-elegantblack-700 transition hover:text-burgundy-600"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={togglePlay}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        whileTap={{ scale: 0.94 }}
        whileHover={{ scale: 1.05 }}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-burgundy-700 text-champagne-300 glow-burgundy shadow-2xl transition-shadow hover:glow-rosegold sm:h-14 sm:w-14"
        style={{
          boxShadow:
            "0 12px 40px -10px rgba(77,18,35,0.6), inset 0 1px 0 rgba(245,230,200,0.2)",
        }}
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        <span className="absolute inset-0 rounded-full border border-champagne-400/40" />
        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.span
              key="pause"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <Pause size={18} fill="currentColor" />
            </motion.span>
          ) : (
            <motion.span
              key="play"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="ml-0.5"
            >
              <Music size={18} />
            </motion.span>
          )}
        </AnimatePresence>

        {isPlaying && (
          <motion.span
            className="absolute inset-0 rounded-full border border-champagne-400/40"
            animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
        )}
      </motion.button>

      <audio
        ref={audioRef}
        src={MUSIC.track1}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
}
