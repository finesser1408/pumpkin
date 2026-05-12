import { useLocalStorage } from "@/hooks/use-local-storage";

const MEMORIES = [
  {
    id: "laugh",
    title: "The first time you laughed near me",
    body: "A small, surprised sound — the kind that escapes before you can stop it. I have been collecting your laughs ever since.",
    accent: "var(--rose)",
  },
  {
    id: "rain",
    title: "Walking in that gentle rain",
    body: "You didn't run. You just looked up, smiled, and the whole grey afternoon turned gold around you.",
    accent: "var(--gold)",
  },
  {
    id: "song",
    title: "When you hummed our song",
    body: "Half-words, half-breath — and somehow the most honest melody I'd ever heard.",
    accent: "var(--plum-2)",
  },
  {
    id: "name",
    title: "The way you say my name",
    body: "Soft, sure, a little like a secret. As if you've decided I'm worth the gentleness.",
    accent: "var(--rose)",
  },
];

export function FavoriteMemory() {
  const [favorite, setFavorite] = useLocalStorage<string | null>(
    "nicole.favorite-memory",
    null,
  );

  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 text-center">
          <p className="font-script text-2xl text-gradient-gold">choose one to keep —</p>
          <h2 className="mt-1 font-display text-4xl sm:text-5xl">
            Your <span className="text-gradient-romance">favorite memory</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Tap a memory to mark it as yours. It will glow, and we'll remember it for next time.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {MEMORIES.map((m) => {
            const isFav = favorite === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setFavorite(isFav ? null : m.id)}
                aria-pressed={isFav}
                className={`group relative overflow-hidden rounded-3xl glass p-6 text-left transition-all duration-500 hover:-translate-y-1 ${
                  isFav ? "scale-[1.015]" : ""
                }`}
                style={{
                  boxShadow: isFav
                    ? `0 0 0 1px ${m.accent}, 0 30px 80px -20px ${m.accent}, 0 0 60px ${m.accent}55`
                    : `0 20px 60px -30px ${m.accent}`,
                }}
              >
                {/* animated glow ring when favorite */}
                {isFav && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -inset-1 rounded-[28px] opacity-70 animate-pulse-glow"
                    style={{
                      background: `conic-gradient(from 0deg, ${m.accent}, transparent 30%, ${m.accent} 60%, transparent)`,
                      filter: "blur(18px)",
                    }}
                  />
                )}
                <div className="relative">
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className="font-display text-2xl"
                      style={{ color: isFav ? m.accent : undefined }}
                    >
                      {m.title}
                    </h3>
                    <span
                      className="shrink-0 text-xl transition-transform"
                      style={{
                        color: m.accent,
                        transform: isFav ? "scale(1.25)" : "scale(1)",
                        filter: isFav ? `drop-shadow(0 0 10px ${m.accent})` : "none",
                      }}
                      aria-hidden
                    >
                      {isFav ? "★" : "☆"}
                    </span>
                  </div>
                  <p className="mt-3 font-display text-lg leading-relaxed text-white/85">
                    {m.body}
                  </p>
                  <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/50">
                    {isFav ? "saved as your favorite" : "tap to favorite"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
