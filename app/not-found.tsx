import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="grid min-h-[70svh] content-center rounded-b-card bg-cream pb-section pt-section text-center">
      <div className="shell">
        <h1 className="text-hero">
          This page <span className="marker">isn’t here</span>
        </h1>
        <p className="mx-auto mb-9 mt-6 max-w-[30em] text-lg">
          It may have moved, or the link might be wrong.
        </p>
        <Link href="/" className="btn btn-brand">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
