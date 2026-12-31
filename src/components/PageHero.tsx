import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PageHero({
  title,
  subtitle,
  image,
}: {
  title: string;
  subtitle: string;
  image: string;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const title = titleRef.current;
    const sub = subRef.current;
    const orbit = orbitRef.current;
    if (!title || !sub) return;

    if (reduce) {
      gsap.set([title, sub], { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline({ delay: 0.1 });
    tl.fromTo(title, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
      .fromTo(sub, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4');

    if (orbit) {
      gsap.to(orbit, { rotation: 360, duration: 24, ease: 'none', repeat: -1 });
    }
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="relative mx-3 mt-3 flex min-h-[60vh] items-end overflow-hidden rounded-[30px] bg-ink pb-16 pt-32 sm:mx-5 lg:mx-6">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" aria-hidden="true" />
      <div className="tech-grid absolute inset-0 opacity-30" aria-hidden="true" />

      <div
        ref={orbitRef}
        className="pointer-events-none absolute right-[8%] top-[18%] hidden h-40 w-40"
        aria-hidden="true"
      >
        <div className="absolute inset-0 rounded-full border border-white/25" />
        <div className="absolute inset-6 rounded-full border border-dashed border-white/20" />
        <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
        <span className="absolute bottom-2 right-2 h-1.5 w-1.5 rounded-full bg-silver/70" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-silver/70">
            <li>
              <Link to="/" className="transition-colors hover:text-white">Home</Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
            <li aria-current="page" className="text-white">{title}</li>
          </ol>
        </nav>
        <h1
          ref={titleRef}
          className="max-w-4xl font-display text-5xl font-medium leading-[1] tracking-[-0.05em] text-white opacity-0 sm:text-6xl lg:text-7xl"
        >
          {title}
        </h1>
        <p
          ref={subRef}
          className="mt-5 max-w-2xl text-base leading-relaxed text-silver/90 opacity-0 sm:text-lg"
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
