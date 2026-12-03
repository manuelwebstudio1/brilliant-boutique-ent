import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center bg-ink px-5 text-center">
      <p className="text-[11px] uppercase tracking-[0.28em] text-flame">404</p>
      <h1 className="font-display mt-4 text-5xl md:text-7xl">Look not found.</h1>
      <p className="mt-4 max-w-md text-mist">
        That page is not in the boutique. Head back to the collection.
      </p>
      <Link
        href="/shop"
        className="mt-10 bg-flame px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ink"
      >
        Explore collection
      </Link>
    </main>
  );
}
