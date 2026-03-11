import Link from "next/link";

export function Nav() {
  return (
    <nav className="border-b border-white/5 bg-surface/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-serif text-xl text-gold tracking-wide hover:text-gold-dim transition-colors"
        >
          Decisioning Engine
        </Link>
        <div className="flex gap-6 text-sm text-muted">
          <Link href="/" className="hover:text-offwhite transition-colors">
            Home
          </Link>
          <Link
            href="/preview"
            className="hover:text-offwhite transition-colors"
          >
            Preview
          </Link>
        </div>
      </div>
    </nav>
  );
}
