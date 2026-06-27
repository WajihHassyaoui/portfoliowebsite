import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4">
      <p className="font-mono text-sm text-[var(--accent)] mb-4 tracking-widest">
        404
      </p>
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-3 text-center">
        Page not found
      </h1>
      <p className="text-zinc-500 dark:text-zinc-400 text-center mb-10 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-medium hover:opacity-90 transition-opacity focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
      >
        ← Back home
      </Link>
    </div>
  );
}
