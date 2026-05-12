import { useEffect, useRef, useState } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import trackUrl from "@/assets/song/naked.mp3";

/**
 * Floating play/pause button for ambient background music.
 * Persists user preference (playing/muted) across reloads.
 */
const TRACK_URL = trackUrl;

export function MusicToggle() {
  const [wantsPlay, setWantsPlay] = useLocalStorage<boolean>("nicole.music.playing", false);
  const [ready, setReady] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Lazy-create the audio element on the client.
  useEffect(() => {
    const a = new Audio(TRACK_URL);
    a.loop = true;
    a.volume = 0.35;
    a.preload = "none";
    audioRef.current = a;
    setReady(true);
    return () => {
      a.pause();
      audioRef.current = null;
    };
  }, []);

  // Reflect wantsPlay → audio element. Browsers require a gesture for the
  // first play, so we attempt it but swallow rejections.
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (wantsPlay) {
      a.play().catch(() => {
        /* autoplay blocked — wait for next click */
      });
    } else {
      a.pause();
    }
  }, [wantsPlay, ready]);

  const toggle = () => setWantsPlay((p) => !p);

  return (
    <button
      onClick={toggle}
      aria-label={wantsPlay ? "Pause music" : "Play music"}
      aria-pressed={wantsPlay}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full glass shadow-glow-rose transition-transform hover:scale-110"
      title={wantsPlay ? "Pause music" : "Play music"}
    >
      <span
        className={`absolute inset-0 rounded-full ${wantsPlay ? "animate-pulse-glow" : ""}`}
        aria-hidden
      />
      <span className="relative text-xl text-white">
        {wantsPlay ? "❚❚" : "▶"}
      </span>
    </button>
  );
}
