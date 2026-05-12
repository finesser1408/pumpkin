import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** Decorative floating hearts background. Skips render under reduced-motion. */
export function FloatingHearts({ count = 18 }: { count?: number }) {
  const reduced = useReducedMotion();
  // Throttle particle count on small screens for low-end performance.
  const [safeCount, setSafeCount] = useState(count);

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (reduced) {
      setSafeCount(0);
      return;
    }
    const updateCount = () => {
      if (window.innerWidth < 640) {
        setSafeCount(Math.min(count, 8));
      } else {
        setSafeCount(count);
      }
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, [count, reduced]);

  const hearts = useMemo(
    () =>
      Array.from({ length: safeCount }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 22,
        delay: Math.random() * 12,
        duration: 14 + Math.random() * 14,
        color: i % 3 === 0 ? "var(--gold)" : i % 3 === 1 ? "var(--rose)" : "var(--rose-soft)",
        opacity: 0.4 + Math.random() * 0.5,
      })),
    [safeCount],
  );

  if (!isMounted || safeCount === 0) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute animate-float-up"
          style={{
            left: `${h.left}%`,
            bottom: "-10vh",
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            color: h.color,
            opacity: h.opacity,
            fontSize: `${h.size}px`,
            // Use will-change sparingly; helps GPU offload on capable devices.
            willChange: "transform, opacity",
            filter: "drop-shadow(0 0 6px currentColor)",
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
