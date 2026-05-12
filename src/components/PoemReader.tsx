import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export type Poem = {
  title: string;
  subtitle: string;
  lines: string[];
  accent: "rose" | "gold" | "plum";
};

const accentToken: Record<Poem["accent"], string> = {
  rose: "var(--rose)",
  gold: "var(--gold)",
  plum: "var(--plum-2)",
};

type Props = {
  poem: Poem | null;
  onClose: () => void;
};

/** Full-screen immersive poem reader with line-by-line reveal + share. */
export function PoemReader({ poem, onClose }: Props) {
  const reduced = useReducedMotion();
  const [shared, setShared] = useState<"idle" | "ok" | "copied">("idle");

  useEffect(() => {
    if (!poem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [poem, onClose]);

  useEffect(() => {
    setShared("idle");
  }, [poem]);

  if (!poem) return null;

  const accent = accentToken[poem.accent];

  const handleShare = async () => {
    const text = `"${poem.title}" — for Nicole\n\n${poem.lines.join("\n")}`;
    const shareData = { title: `${poem.title} — for Nicole`, text };
    try {
      if (typeof navigator !== "undefined" && (navigator as Navigator).share) {
        await (navigator as Navigator).share(shareData);
        setShared("ok");
      } else {
        await navigator.clipboard.writeText(text);
        setShared("copied");
      }
      setTimeout(() => setShared("idle"), 2200);
    } catch {
      /* user cancelled */
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-xl animate-[fade-up_.4s_ease]"
      role="dialog"
      aria-modal
      aria-label={`Poem: ${poem.title}`}
    >
      {/* Aurora glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(60% 50% at 50% 0%, ${accent}33, transparent 70%), radial-gradient(40% 40% at 50% 100%, ${accent}22, transparent 70%)`,
        }}
      />

      <button
        onClick={onClose}
        className="fixed right-4 top-4 z-10 rounded-full glass px-4 py-2 text-sm text-white hover:bg-white/15"
        aria-label="Close poem"
      >
        ✕ Close
      </button>

      <button
        onClick={handleShare}
        className="fixed left-4 top-4 z-10 rounded-full glass px-4 py-2 text-sm text-white hover:bg-white/15"
        aria-label="Share this poem"
      >
        {shared === "copied" ? "✓ Copied" : shared === "ok" ? "✓ Shared" : "↗ Share"}
      </button>

      <article className="relative mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
        <p
          className="font-script text-2xl"
          style={{
            color: accent,
            animation: reduced ? undefined : "fade-up .7s .05s both",
          }}
        >
          {poem.subtitle}
        </p>
        <h2
          className="mt-2 font-display text-5xl text-gradient-romance sm:text-6xl md:text-7xl"
          style={{ animation: reduced ? undefined : "fade-up .8s .15s both" }}
        >
          {poem.title}
        </h2>

        <div className="mt-10 space-y-4 font-display text-xl leading-relaxed text-white/90 sm:text-2xl md:text-3xl">
          {poem.lines.map((line, i) => (
            <p
              key={i}
              style={{
                animation: reduced
                  ? undefined
                  : `fade-up .8s ${0.35 + i * 0.18}s both`,
              }}
            >
              {line}
            </p>
          ))}
        </div>

        <div
          className="mt-14 h-px w-24"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        />
        <p
          className="mt-4 font-script text-lg"
          style={{ color: accent, animation: reduced ? undefined : "fade-up .8s 1.6s both" }}
        >
          — for Nicole, always
        </p>
      </article>
    </div>
  );
}
