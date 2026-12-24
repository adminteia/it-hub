import Link from "next/link";

export default function NotFound() {
  return (
    <div className="doodle-card max-w-xl p-6">
      <h1 className="font-heading text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-sm font-medium text-muted">
        That page is not on nxthop. If you were opening a hosted portfolio, check
        the slug and try again.
      </p>
      <p className="mt-4 flex flex-wrap gap-4 text-sm font-bold">
        <Link href="/" className="underline decoration-2 underline-offset-4">
          Home
        </Link>
        <Link
          href="/portfolio-builder"
          className="underline decoration-2 underline-offset-4"
        >
          Portfolio Builder
        </Link>
      </p>
    </div>
  );
}
