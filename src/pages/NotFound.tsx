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
      <section className="flex bg-mist px-3 pb-3 pt-28 sm:px-6 sm:pb-6 sm:pt-32">
        <div className="relative isolate flex min-h-[75vh] w-full items-center justify-center overflow-hidden rounded-[2rem] bg-ink py-16 lg:rounded-[2.5rem]">
        <div className="tech-grid absolute inset-0 opacity-40" />
        <div className="relative px-4 text-center">
          <Logo className="mx-auto h-20 w-auto" />
          <p className="mt-10 font-display text-7xl font-medium text-white sm:text-8xl">404</p>
          <p className="mt-4 font-display text-xl font-medium text-silver">
            This page has flown out of range.
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-silver/70">
            The page you are looking for could not be found. Let&apos;s get you back on course.
          </p>
          <Link
            to="/"
            className="mt-10 inline-block rounded-full border border-white bg-white px-8 py-4 font-display text-sm font-medium text-ink transition-all duration-200 hover:bg-transparent hover:text-white"
          >
            Back to Home
          </Link>
        </div>
        </div>
      </section>
    </>
  );
}
