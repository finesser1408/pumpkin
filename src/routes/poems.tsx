import { createFileRoute, Link } from "@tanstack/react-router";
import { FloatingHearts } from "@/components/FloatingHearts";
import { PoemGallery } from "@/components/PoemGallery";
import { SiteNav } from "@/components/SiteNav";
import { MusicToggle } from "@/components/MusicToggle";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/poems")({
  head: () => ({
    meta: [
      { title: "Poems for Nicole Nyasha Mutore" },
      {
        name: "description",
        content: "A small gallery of romantic poems written for Nicole Nyasha Mutore.",
      },
      { property: "og:title", content: "Poems for Nicole" },
      { property: "og:description", content: "Six tender poems — for you." },
    ],
  }),
  component: PoemsPage,
});

function PoemsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden text-white">
      <FloatingHearts count={14} />
      <SiteNav />
      <MusicToggle />

      <section className="relative px-6 pb-12 pt-32">
        <div className="mx-auto max-w-6xl text-center animate-fade-up">
          <p className="font-script text-2xl text-gradient-gold">words, gathered softly —</p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl">
            <span className="text-gradient-romance">Poems</span> for you
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/75">
            Tap a card to open a poem. Each one is small, but each one is yours.
          </p>
        </div>
      </section>

      <section className="relative px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          <PoemGallery />
        </div>
      </section>

      <ShortPoems />

      <section className="px-6 pb-24 text-center">
        <Link
          to="/home"
          className="inline-block rounded-full glass px-6 py-3 text-white/90 hover:bg-white/15"
        >
          ← Back to the love letter
        </Link>
      </section>

      <footer className="px-6 pb-12 pt-6 text-center text-xs uppercase tracking-[0.35em] text-white/40">
        made with ♥ for Nicole · 2026
      </footer>
    </main>
  );
}

function ShortPoems() {
  const ref = useReveal<HTMLElement>();
  const poems = [
    { text: "Your name is a song\nmy heart learned to sing,\nthe softest of whispers\nthe joy that you bring.", color: "var(--rose)" },
    { text: "In the quiet of night,\nunder stars clear and blue,\nevery wish that I make\nleads me right back to you.", color: "var(--gold)" },
    { text: "Like petals on water,\nlike light on the sea,\nyou're the beauty of everything\nhappening to me.", color: "var(--plum-2)" },
    { text: "I searched for a reason,\na purpose, a sign,\nand found it the moment\nyour hand rested in mine.", color: "var(--rose)" },
    { text: "Not just a season,\nnot just a day,\nI'll love you in every\npossible way.", color: "var(--gold)" },
    { text: "The world is so loud,\nso heavy, so fast,\nbut in your sweet presence\nmy peace is found at last.", color: "var(--plum-2)" },
    { text: "A smile like the morning,\neyes like the deep,\nyou're the only promise\nI'm willing to keep.", color: "var(--rose)" },
    { text: "Two hearts in a rhythm,\ntwo souls in a dance,\nforever is found\nin a single soft glance.", color: "var(--gold)" },
    { text: "You are the anchor\nwhen storms start to rise,\nthe light in my darkness,\nthe home in your eyes.", color: "var(--plum-2)" },
    { text: "If love was a canvas\nand time was the ink,\nyou're the only masterpiece\nof which I could think.", color: "var(--rose)" },
  ];

  return (
    <section ref={ref} className="reveal relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mb-16 text-center">
          <p className="font-script text-2xl text-gradient-gold">whispers of the heart</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl">Ten small <span className="text-gradient-romance">verses</span></h2>
        </header>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {poems.map((p, i) => (
            <div 
              key={i} 
              className="group relative rounded-3xl glass p-8 transition-all duration-500 hover:-translate-y-2"
              style={{ 
                animationDelay: `${i * 0.1}s`,
                borderLeft: `4px solid ${p.color}`
              }}
            >
              <p className="whitespace-pre-line font-display text-lg italic leading-relaxed text-white/90">
                {p.text}
              </p>
              <span className="absolute bottom-4 right-6 text-2xl opacity-20 transition-opacity group-hover:opacity-100" style={{ color: p.color }}>♥</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
