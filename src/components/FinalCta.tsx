import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';

export default function FinalCta({
  heading,
  text,
}: {
  heading: string;
  text: string;
}) {
  return (
    <section className="relative mx-3 mb-4 overflow-hidden rounded-[30px] bg-ink py-24 sm:mx-5 lg:mx-6">
      <div className="tech-grid absolute inset-0 opacity-40" />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/images/drone-sunset-field.jpg)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          {heading}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-silver/90 sm:text-lg">
          {text}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={BUSINESS.phoneLink}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white bg-white px-8 py-4 font-display text-sm font-semibold text-ink transition-all duration-200 hover:bg-transparent hover:text-white sm:w-auto"
          >
            <Phone className="h-4 w-4" strokeWidth={2.4} />
            Call {BUSINESS.phone}
          </a>
          <Link
            to="/contact"
            className="w-full rounded-full border border-white px-8 py-4 font-display text-sm font-semibold text-white transition-all duration-200 hover:bg-white hover:text-ink sm:w-auto"
          >
            Request a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
