import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-6xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Product not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          We couldn't find the floor you're looking for.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand"
          >
            Go home
          </Link>
          <Link
            href="/vinyl"
            className="inline-flex items-center justify-center border border-border px-6 py-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:bg-cream"
          >
            Browse floors
          </Link>
        </div>
      </div>
    </div>
  );
}
