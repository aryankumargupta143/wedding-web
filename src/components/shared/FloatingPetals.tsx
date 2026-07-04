import { useMemo } from "react";

/**
 * Floating flower petals and glowing particles layered behind content.
 * Optimized: reduced element count and GPU-isolated with will-change + contain.
 */
type PetalVariant = "rose" | "gold" | "sparkle";

interface PetalDef {
  id: number;
  left: string;
  delay: number;
  duration: number;
  size: number;
  rotate: number;
  variant: PetalVariant;
  opacity: number;
}

function petal(variant: PetalVariant, id: number): PetalDef {
  const seed = id * 9301 + 49297;
  const rand = (n: number) => (seed * (n + 1)) % 100;
  return {
    id,
    left: `${rand(1)}%`,
    delay: (rand(2) / 100) * 18,
    duration: 22 + (rand(3) % 18),
    size: 6 + (seed % 14),
    rotate: seed % 360,
    variant,
    opacity: 0.35 + (seed % 40) / 100,
  };
}

export default function FloatingPetals({
  density = 22,
  sparkles = 14,
}: {
  density?: number;
  sparkles?: number;
}) {
  const petals = useMemo(
    () =>
      Array.from({ length: density }).map((_, i) =>
        petal(i % 3 === 0 ? "gold" : i % 3 === 1 ? "rose" : "sparkle", i)
      ),
    [density]
  );

  const stars = useMemo(
    () => Array.from({ length: sparkles }).map((_, i) => petal("sparkle", i + 500)),
    [sparkles]
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      style={{ contain: "strict" }}
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="float-petal absolute"
          style={{
            left: p.left,
            top: "-8vh",
            width: `${p.size}px`,
            height: `${p.size * 1.4}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rotate}deg)`,
            willChange: "transform",
            background:
              p.variant === "rose"
                ? "radial-gradient(circle at 30% 30%, #f0b8a9 0%, #c97f6a 70%, transparent 75%)"
                : p.variant === "gold"
                ? "radial-gradient(circle at 30% 30%, #f5e6c8 0%, #d9b87a 70%, transparent 75%)"
                : "transparent",
            borderRadius: p.variant === "sparkle" ? "0" : "50% 50% 35% 35% / 60% 60% 40% 40%",
          }}
        >
          {p.variant === "sparkle" && (
            <span
              className="block h-full w-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 240, 200, 1) 0%, rgba(217,184,122,0.6) 40%, transparent 70%)",
                clipPath:
                  "polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%)",
              }}
            />
          )}
        </span>
      ))}

      {/* Glow orbs — minimal count for performance */}
      <div className="absolute inset-0" style={{ contain: "layout" }}>
        {stars.map((s) => (
          <span
            key={`s-${s.id}`}
            className="absolute block animate-pulse"
            style={{
              left: s.left,
              top: `${(s.id * 73) % 100}%`,
              width: 4 + (s.id % 4),
              height: 4 + (s.id % 4),
              opacity: s.opacity * 0.5,
              animationDuration: `${5 + (s.id % 6)}s`,
              animationDelay: `${s.delay}s`,
              background:
                "radial-gradient(circle, rgba(255,235,180,1), rgba(217,184,122,0))",
              borderRadius: "999px",
              filter: "blur(0.5px)",
              willChange: "opacity",
            }}
          />
        ))}
      </div>
    </div>
  );
}
