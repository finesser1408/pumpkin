import { createFileRoute, Link } from "@tanstack/react-router";
import { FloatingHearts } from "@/components/FloatingHearts";
import { PhotoGallery } from "@/components/PhotoGallery";
import { SiteNav } from "@/components/SiteNav";
import { MusicToggle } from "@/components/MusicToggle";
import { FavoriteMemory } from "@/components/FavoriteMemory";
import { useReveal } from "@/hooks/use-reveal";
const imageModules = import.meta.glob('../assets/pumpkin/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, import: 'default' });
const portrait = Object.values(imageModules)[0] as string;

export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "For Nicole Nyasha Mutore — A Love Letter in Pixels" },
      {
        name: "description",
        content: "A romantic, premium digital tribute for Nicole Nyasha Mutore — poems, photos, and golden moments.",
      },
      { property: "og:title", content: "For Nicole Nyasha Mutore" },
      { property: "og:description", content: "A digital love letter — poems, photos, and golden moments." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden text-white">
      <FloatingHearts />
      <SiteNav />
      <MusicToggle />
      {/* HERO */}
      <section className="relative flex min-h-screen items-center justify-center px-6 pt-28">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-romance opacity-70"
          style={{ maskImage: "radial-gradient(80% 60% at 50% 40%, black, transparent)" }}
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="animate-fade-up text-center md:text-left">
            <p className="font-script text-2xl text-gradient-gold">a love letter, for —</p>
            <h1 className="mt-2 font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
              <span className="text-gradient-romance">Nicole</span>
              <br />
              <span className="text-white/90">Nyasha</span>{" "}
              <span className="text-gradient-gold">Mutore</span>
            </h1>
            <p className="mt-6 max-w-md font-display text-lg text-white/80 md:text-xl">
              In a universe of ordinary nouns, your name is the only adjective that matters.
              This page is a quiet room I built — just for you.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <Link
                to="/gallery"
                className="rounded-full bg-gradient-to-r from-[color:var(--gold)] to-[color:var(--rose)] px-6 py-3 font-medium text-black shadow-glow-rose transition-transform hover:scale-105"
              >
                Enter our gallery
              </Link>
              <Link
                to="/poems"
                className="rounded-full glass px-6 py-3 font-medium text-white hover:bg-white/15"
              >
                Read the poems →
              </Link>
            </div>
          </div>

          {/* Portrait with rotating glow */}
          <div className="relative mx-auto aspect-square w-[280px] sm:w-[340px] md:w-[420px]">
            <div
              aria-hidden
              className="absolute inset-[-18px] animate-spin-slow rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, var(--rose), var(--gold), var(--plum-2), var(--rose-soft), var(--rose))",
                filter: "blur(14px)",
                opacity: 0.7,
              }}
            />
            <div className="relative h-full w-full animate-pulse-glow overflow-hidden rounded-full ring-2 ring-white/30">
              <img
                src={portrait}
                alt="Portrait inspired by Nicole"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="absolute -right-2 top-6 animate-heartbeat text-3xl text-[color:var(--rose)] drop-shadow-[0_0_8px_currentColor]">
              ♥
            </span>
            <span className="absolute -left-4 bottom-10 animate-heartbeat text-2xl text-[color:var(--gold)] drop-shadow-[0_0_8px_currentColor]" style={{ animationDelay: ".5s" }}>
              ♥
            </span>
          </div>
        </div>
        <a
          href="#quote"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-white/60 hover:text-white"
        >
          scroll ↓
        </a>
      </section>

      {/* QUOTE */}
      <Quote />

      {/* LETTER SECTION */}
      <section className="relative px-6 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="rounded-3xl glass p-8 shadow-glow-rose sm:p-12 animate-fade-up">
            <p className="font-script text-3xl text-gradient-gold">A letter for you —</p>
            <div className="mt-8 space-y-6 font-display text-xl leading-relaxed text-white/90">
              <p>
                I hope you know that to me you're worth everything. Whether I'm turning into Gru and steal the moon for you, you're worth all the trouble and hustle I'll go through just to keep you around.
              </p>
              <p>
                My life revolves around you. You're my world, my princess, my queen, my love, my everything, my number one. Every part of me loves you in the perfect and imperfect moments.
              </p>
              <p className="font-script text-2xl text-[color:var(--rose)]">
                I love you, Nicole.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MEMORIES & STORY */}
      <section className="relative space-y-12 py-12">
        <FavoriteMemory />
        <Memory />
        <Fairytale />
      </section>

      {/* CLOSING */}
      <Closing />

      <footer className="px-6 pb-12 pt-6 text-center text-xs uppercase tracking-[0.35em] text-white/40">
        made with ♥ for Nicole · 2026
      </footer>
    </main>
  );
}

function Quote() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="quote" ref={ref} className="reveal relative px-6 py-16">
      <blockquote className="mx-auto max-w-3xl text-center">
        <p className="font-display text-3xl leading-snug sm:text-4xl md:text-5xl">
          <span className="text-gradient-gold">“</span>
          You are my sunflower, my 1,000 tries until I get it right,
          <br />
          my forever wish.
          <span className="text-gradient-gold">”</span>
        </p>
        <footer className="mt-6 font-script text-xl text-[color:var(--rose)]">— for you, always</footer>
      </blockquote>
    </section>
  );
}



function Memory() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="reveal relative px-6 py-12">
      <div className="mx-auto max-w-4xl rounded-3xl glass p-8 shadow-glow-gold sm:p-12">
        <p className="font-script text-2xl text-[color:var(--gold)]">a memory I keep —</p>
        <h3 className="mt-2 font-display text-3xl sm:text-4xl text-gradient-romance">
          The first time you laughed near me.
        </h3>
        <p className="mt-4 font-display text-lg leading-relaxed text-white/85 sm:text-xl">
          It wasn't loud. It wasn't long. It was a small, surprised sound — the kind of laugh that
          escapes before you can stop it. And something inside me, very quietly, decided:
          <em className="text-[color:var(--rose)]"> oh. there she is.</em> I have been collecting
          your laughs ever since, like coins for a fountain I'll never need to throw them in.
        </p>
      </div>
    </section>
  );
}



function Fairytale() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="reveal relative px-6 py-12">
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-script text-2xl text-[color:var(--gold)]">our fairytale —</p>
        <h3 className="mt-4 font-display text-4xl sm:text-5xl text-gradient-romance">
          My Fiona & Your Shrek
        </h3>
        <p className="mt-6 font-display text-xl leading-relaxed text-white/80 italic">
          “You're every fairytale character I could think of. You're my Fiona and I'm your Shrek, My Eleven and I'm your Mike. If any day you ever feel the need to talk I'll be there for you no matter how busy I am.”
        </p>
      </div>
    </section>
  );
}

function Closing() {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className="reveal relative px-6 py-16 text-center">
      <h2 className="font-display text-4xl sm:text-5xl">
        Want to read what I wrote for you?
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-white/75">
        Six small poems, in your name and around it. Some are quiet, some are gold.
      </p>
      <Link
        to="/poems"
        className="mt-8 inline-block rounded-full bg-gradient-to-r from-[color:var(--rose)] to-[color:var(--gold)] px-8 py-4 font-medium text-black shadow-glow-rose transition-transform hover:scale-105"
      >
        Open the poem gallery →
      </Link>
    </section>
  );
}
