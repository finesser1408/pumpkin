import { Link } from "@tanstack/react-router";

export function SiteNav() {
  return (
    <nav className="fixed left-1/2 top-4 z-40 -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full glass px-2 py-1.5 text-sm">
        <Link
          to="/home"
          activeProps={{ className: "bg-white/15 text-white" }}
          className="rounded-full px-4 py-1.5 text-white/80 transition-colors hover:text-white"
        >
          Home
        </Link>
        <Link
          to="/poems"
          activeProps={{ className: "bg-white/15 text-white" }}
          className="rounded-full px-4 py-1.5 text-white/80 transition-colors hover:text-white"
        >
          Poems
        </Link>
        <Link
          to="/gallery"
          activeProps={{ className: "bg-white/15 text-white" }}
          className="hidden rounded-full px-4 py-1.5 text-white/80 transition-colors hover:text-white sm:inline-block"
        >
          Gallery
        </Link>
      </div>
    </nav>
  );
}
