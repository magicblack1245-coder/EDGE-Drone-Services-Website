import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Logo } from '@/data/business';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | EDGE Drone Services, LLC</title>
        <meta name="description" content="The page you are looking for could not be found." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-ink">
        <div className="tech-grid absolute inset-0 opacity-40" />
        <div className="relative px-4 text-center">
          <Logo className="mx-auto h-20 w-auto" />
          <p className="mt-10 font-display text-6xl font-extrabold text-white sm:text-7xl">404</p>
          <p className="mt-4 font-display text-xl font-semibold text-silver">
            This page has flown out of range.
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-silver/70">
            The page you are looking for could not be found. Let&apos;s get you back on course.
          </p>
          <Link
            to="/"
            className="mt-10 inline-block border-2 border-white bg-white px-8 py-4 font-display text-sm font-semibold uppercase tracking-wide text-ink transition-all duration-200 hover:bg-transparent hover:text-white"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}
