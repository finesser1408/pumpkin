import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const imageModules = import.meta.glob('../assets/pumpkin/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, import: 'default' });

const captions = [
  "Soft like morning light",
  "Whispers in violet",
  "Golden hour, golden heart",
  "Petals of you",
  "Stars wrote your name",
  "Forever, in pink",
  "A beautiful memory",
  "Timeless grace",
  "Radiant as always",
  "A moment captured",
];

const PHOTOS = Object.values(imageModules).map((src, index) => ({
  src: src as string,
  caption: captions[index % captions.length],
}));

export function PhotoGallery({ limit }: { limit?: number }) {
  const [idx, setIdx] = useState<number | null>(null);
  const reduced = useReducedMotion();

  const displayPhotos = limit ? PHOTOS.slice(0, limit) : PHOTOS;

  const close = useCallback(() => setIdx(null), []);
  const next = useCallback(
    () => setIdx((i) => (i === null ? i : (i + 1) % PHOTOS.length)),
    [],
  );
  const prev = useCallback(
    () => setIdx((i) => (i === null ? i : (i - 1 + PHOTOS.length) % PHOTOS.length)),
    [],
  );

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [idx, close, next, prev]);

  // ---- Touch swipe ----
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next();
      else prev();
    }
    touchStart.current = null;
  };

  // ---- Hover zoom (pointer-tracked transform on the open image) ----
  const imgRef = useRef<HTMLImageElement | null>(null);
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const img = imgRef.current;
    if (!img) return;
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    img.style.transformOrigin = `${x}% ${y}%`;
    img.style.transform = "scale(1.6)";
  };
  const onPointerLeave = () => {
    const img = imgRef.current;
    if (!img) return;
    img.style.transform = "scale(1)";
  };

  // ---- Slideshow ----
  const [isSlideshow, setIsSlideshow] = useState(false);
  useEffect(() => {
    if (!isSlideshow || idx === null) return;
    const interval = setInterval(() => {
      next();
    }, 3000); // Change every 3 seconds
    return () => clearInterval(interval);
  }, [isSlideshow, idx, next]);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {displayPhotos.map((p, i) => (
          <button
            key={i}
            onClick={() => {
              setIdx(i);
              setIsSlideshow(false); // Default to manual when opening
            }}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl glass shadow-glow-rose transition-transform duration-500 hover:-translate-y-1 hover:scale-[1.02]"
            style={reduced ? undefined : { animation: `fade-up .9s ${i * 0.08}s both` }}
            aria-label={`Open photo: ${p.caption}`}
          >
            <img
              src={p.src}
              alt={p.caption}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-left">
              <p className="font-script text-lg text-gradient-romance">{p.caption}</p>
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10 group-hover:ring-[color:var(--rose)]/60" />
          </button>
        ))}
      </div>

      {idx !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-xl animate-[fade-up_.3s_ease]"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          role="dialog"
          aria-modal
        >
          {/* Top Controls */}
          <div className="absolute right-4 top-4 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsSlideshow(!isSlideshow)}
              className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm transition-all ${
                isSlideshow 
                  ? "bg-[color:var(--rose)] text-white shadow-glow-rose" 
                  : "glass text-white hover:bg-white/15"
              }`}
              aria-label={isSlideshow ? "Stop slideshow" : "Start slideshow"}
            >
              <span>{isSlideshow ? "⏸" : "▶"}</span>
              <span>{isSlideshow ? "Slideshow On" : "Slideshow"}</span>
            </button>
            <button
              onClick={close}
              className="rounded-full glass px-4 py-1.5 text-sm text-white hover:bg-white/15"
              aria-label="Close"
            >
              ✕ Close
            </button>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
              setIsSlideshow(false);
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full glass p-4 text-3xl text-white transition-all hover:bg-white/15 active:scale-95"
            aria-label="Previous"
          >
            ‹
          </button>

          <figure
            className="relative flex max-h-[75vh] max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative overflow-hidden rounded-2xl shadow-glow-rose"
              onPointerMove={onPointerMove}
              onPointerLeave={onPointerLeave}
            >
              <img
                ref={imgRef}
                src={PHOTOS[idx].src}
                alt={PHOTOS[idx].caption}
                className="block max-h-[65vh] w-auto object-contain transition-transform duration-300 ease-out"
              />
              {isSlideshow && (
                <div className="absolute bottom-0 left-0 h-1 bg-[color:var(--rose)] animate-[progress_3s_linear_infinite]" style={{ width: '100%' }} />
              )}
            </div>
            <figcaption className="mt-4 text-center font-script text-2xl text-gradient-romance">
              {PHOTOS[idx].caption}
            </figcaption>
            <p className="mt-2 text-[11px] uppercase tracking-[0.4em] text-white/40">
              {idx + 1} of {PHOTOS.length} · hover to zoom
            </p>
          </figure>

          {/* Thumbnail strip */}
          <div
            className="mt-6 flex max-w-full gap-2 overflow-x-auto rounded-2xl glass p-3"
            onClick={(e) => e.stopPropagation()}
          >
            {PHOTOS.map((p, i) => (
              <button
                key={i}
                onClick={() => {
                  setIdx(i);
                  setIsSlideshow(false);
                }}
                className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg ring-2 transition-all duration-300 ${
                  i === idx
                    ? "ring-[color:var(--rose)] scale-110 shadow-glow-rose"
                    : "ring-transparent opacity-40 hover:opacity-100"
                }`}
                aria-label={`Go to photo ${i + 1}`}
              >
                <img src={p.src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
              setIsSlideshow(false);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full glass p-4 text-3xl text-white transition-all hover:bg-white/15 active:scale-95"
            aria-label="Next"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
