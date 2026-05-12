import { createFileRoute, Link } from "@tanstack/react-router";
import { PhotoGallery } from "@/components/PhotoGallery";
import { FloatingHearts } from "@/components/FloatingHearts";
import { SiteNav } from "@/components/SiteNav";
import { MusicToggle } from "@/components/MusicToggle";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Moments Framed — For Nicole" },
      { name: "description", content: "A gallery of precious moments for Nicole Nyasha Mutore." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <main className="relative min-h-screen text-white">
      <FloatingHearts />
      <SiteNav />
      <MusicToggle />
      
      <section className="relative px-6 py-32">
        <div className="mx-auto max-w-6xl">
          <header className="mb-16 text-center">
            <p className="font-script text-3xl text-gradient-gold">moments, framed</p>
            <h1 className="mt-2 font-display text-5xl sm:text-6xl md:text-7xl">
              A gallery of <span className="text-gradient-romance">you</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-white/70">
              A collection of every beautiful moment we've shared, and the many more to come. 
              Tap any photo to enter our world.
            </p>
          </header>

          <PhotoGallery />

          <footer className="mt-24 text-center">
            <Link
              to="/home"
              className="inline-block rounded-full glass px-8 py-4 text-white/90 transition-all hover:bg-white/15"
            >
              ← Back to the love letter
            </Link>
          </footer>
        </div>
      </section>

      <footer className="px-6 pb-12 pt-6 text-center text-xs uppercase tracking-[0.35em] text-white/40">
        made with ♥ for Nicole · 2026
      </footer>
    </main>
  );
}
