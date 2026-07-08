import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-4 pt-16 text-center">
      <p className="text-7xl font-bold gradient-text">404</p>
      <h1 className="mt-4 text-2xl font-bold">This flight path doesn&apos;t exist</h1>
      <p className="mt-2 max-w-md opacity-70">
        The page you&apos;re looking for has flown off the map. Let&apos;s get you back
        to base.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-gradient-to-r from-electric to-cyan-brand px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-electric/30 transition hover:scale-105"
      >
        Return Home
      </Link>
    </div>
  );
}
