import { createFileRoute, Link } from "@tanstack/react-router";
import { FloatingHearts } from "@/components/FloatingHearts";

const imageModules = import.meta.glob('../assets/pumpkin/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, import: 'default' });
const allImages = Object.values(imageModules) as string[];
// Randomly shuffle or just take a few
const splashImages = allImages.slice(0, 4);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "To The Love Of My Life" },
      { name: "description", content: "A special surprise for Nicole Nyasha Mutore." },
    ],
  }),
  component: SplashPage,
});

function SplashPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a] text-white">
      <FloatingHearts count={24} />
      
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <header className="animate-fade-up">
          <p className="font-script text-3xl text-gradient-gold">A special surprise, for —</p>
          <h1 className="mt-4 font-display text-6xl leading-tight sm:text-7xl md:text-8xl lg:text-9xl">
            To The <span className="text-gradient-romance">Love</span> Of My <span className="text-gradient-gold">Life</span>
          </h1>
        </header>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {splashImages.map((src, i) => (
            <div 
              key={i} 
              className="group relative aspect-[4/5] animate-fade-up overflow-hidden rounded-2xl border border-white/10 shadow-2xl transition-all duration-700 hover:scale-105 hover:shadow-glow-rose"
              style={{ animationDelay: `${0.3 + i * 0.15}s` }}
            >
              <img 
                src={src} 
                alt="" 
                className="h-full w-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          ))}
        </div>

        <div className="mt-24 animate-fade-up" style={{ animationDelay: '1s' }}>
          <Link
            to="/home"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[color:var(--rose)] to-[color:var(--gold)] px-12 py-6 text-2xl font-bold tracking-wide text-black transition-all duration-300 hover:scale-105 hover:shadow-glow-gold active:scale-95"
          >
            <span className="relative z-10">Enjoy Your Surprise</span>
            <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-2">→</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 transition-transform duration-1000 group-hover:translate-x-full" />
          </Link>
          <p className="mt-6 text-sm uppercase tracking-[0.4em] text-white/40 animate-pulse">
            Click to open your heart
          </p>
        </div>
      </div>

      {/* Ambient background glows */}
      <div className="absolute -left-20 top-0 h-[500px] w-[500px] rounded-full bg-rose-900/10 blur-[150px] animate-pulse" />
      <div className="absolute -right-20 bottom-0 h-[500px] w-[500px] rounded-full bg-gold-900/10 blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
    </main>
  );
}
