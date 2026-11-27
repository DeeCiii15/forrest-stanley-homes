import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.2em] text-brass uppercase">
        Missing page
      </p>
      <h1 className="mt-4 font-serif text-5xl text-navy">That page is not here.</h1>
      <p className="mt-4 max-w-md text-muted">
        The address may have changed. Start from the homepage or call me.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-12 items-center bg-navy px-6 text-[11px] font-medium tracking-[0.18em] text-white uppercase"
      >
        Back to the homepage
      </Link>
    </div>
  );
}
