import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { gsap } from 'gsap';
import {
  Crosshair,
  ShieldCheck,
  Clock,
  BarChart3,
  Sprout,
  HardHat,
  ChevronRight,
  Star,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import Faq from '@/components/Faq';
import FinalCta from '@/components/FinalCta';
import ParallaxImage from '@/components/ParallaxImage';

const GALLERY = [
  { src: '/images/drone-sunset-field.jpg', alt: 'Commercial drone flying above an agricultural field at sunset in Colorado.' },
  { src: '/images/wheat-tractor.jpg', alt: 'Aerial view of a tractor working a golden wheat field.' },
  { src: '/images/cattle-pasture.jpg', alt: 'Aerial perspective of cattle grazing on Colorado ranchland pasture.' },
  { src: '/images/construction-aerial-1.jpg', alt: 'Aerial view of an active construction site with heavy machinery.' },
  { src: '/images/rice-terraces.jpg', alt: 'Drone perspective of terraced farmland from above.' },
  { src: '/images/construction-cranes-1.jpg', alt: 'Aerial view of tower cranes on a large development project.' },
  { src: '/images/hay-bales.jpg', alt: 'Top-down drone view of hay bales on harvested farmland.' },
  { src: '/images/excavator-1.jpg', alt: 'Aerial view of an excavator moving earth on a construction site.' },
  { src: '/images/drone-pilot.jpg', alt: 'Professional drone pilot operating a commercial quadcopter.' },
];

const WHY = [
  {
    icon: Crosshair,
    title: 'Precision-Focused Approach',
    text: 'Every flight is planned and flown with accuracy at the center, so the information you receive reflects the true condition of your land or project.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance-Conscious Operations',
    text: 'We operate responsibly and in line with applicable aviation requirements, giving you confidence in how your aerial data is collected.',
  },
  {
    icon: Clock,
    title: 'Timely Service',
    text: 'Seasons and project schedules do not wait. We respond quickly and deliver service when it matters to your operation.',
  },
  {
    icon: BarChart3,
    title: 'Data-Driven Support',
    text: 'We help turn aerial perspectives into practical information you can use to make smarter operational decisions.',
  },
  {
    icon: Sprout,
    title: 'Agriculture Expertise',
    text: 'From ranchland to row crops, we understand the working realities of agricultural operations across Colorado.',
  },
  {
    icon: HardHat,
    title: 'Construction Expertise',
    text: 'We support construction professionals with aerial perspectives that keep projects visible and documented.',
  },
];

const STEPS = [
  {
    n: '01',
    title: 'Discuss Your Project',
    text: 'Tell us about your agricultural or construction needs — your goals, your timeline, and the perspective you are looking for.',
  },
  {
    n: '02',
    title: 'Plan Your Drone Services',
    text: 'We work with you to determine the appropriate approach and project requirements for your operation.',
  },
  {
    n: '03',
    title: 'Get the Insights You Need',
    text: 'Receive the agreed-upon drone service and project information, delivered with accuracy and on schedule.',
  },
];

const TESTIMONIALS = [
  {
    quote: 'EDGE Drone Services gave us a view of our ranch we had never seen before. The aerial perspective helped us spot issues early and plan our grazing season with far more confidence.',
    name: 'Rancher, Eastern Colorado',
    detail: 'Ranch & Land Overview',
  },
  {
    quote: 'Professional, responsive, and precise. They arrived on time, flew safely, and the field imagery they delivered helped us make better-informed decisions for the growing season.',
    name: 'Grain Producer, Colorado Front Range',
    detail: 'Crop & Field Insights',
  },
  {
    quote: 'Having current aerial views of our project site kept everyone on the same page. EDGE was easy to work with and understood exactly what our team needed.',
    name: 'Project Manager, Colorado Construction',
    detail: 'Construction Site Aerial Views',
  },
];

const FAQS = [
  {
    q: 'What areas do you serve?',
    a: 'EDGE Drone Services is based in Colorado and provides precision drone services throughout the state and beyond. Contact us to discuss your project location.',
  },
  {
    q: 'What industries do you specialize in?',
    a: 'We focus on agriculture and construction — supporting ranchers, grain producers, and row crop growers, as well as construction professionals and project teams.',
  },
  {
    q: 'How do I get started?',
    a: 'Simply call us at 720-438-9691 or submit a consultation request through our contact form. We will discuss your project needs and the right approach for your operation.',
  },
  {
    q: 'Are your operations compliant with aviation regulations?',
    a: 'Yes. We are committed to compliance-conscious, responsible drone operations on every project.',
  },
  {
    q: 'How quickly can you fly a project?',
    a: 'Timelines depend on the project scope, location, and weather conditions. We prioritize timely service and will work with your schedule whenever possible.',
  },
];

function Hero() {
  const headRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const head = headRef.current;
    const sub = subRef.current;
    const cta = ctaRef.current;
    const orbit = orbitRef.current;
    if (!head || !sub || !cta) return;

    if (reduce) {
      gsap.set([head, sub, cta], { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline({ delay: 0.15 });
    tl.fromTo(head, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' })
      .fromTo(sub, { opacity: 0, y: 35 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo(cta, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4');

    if (orbit) {
      gsap.to(orbit, { rotation: 360, duration: 20, ease: 'none', repeat: -1 });
      gsap.to(orbit.querySelector('.orbit-counter'), {
        rotation: -360,
        duration: 20,
        ease: 'none',
        repeat: -1,
      });
    }
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="relative mx-3 mt-3 flex min-h-[78vh] items-end overflow-hidden rounded-[30px] bg-ink sm:mx-5 lg:mx-6 lg:min-h-[760px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/images/hero-drone-farm.jpg)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/30" aria-hidden="true" />
      <div className="tech-grid absolute inset-0 opacity-40" aria-hidden="true" />

      <div
        ref={orbitRef}
        className="pointer-events-none absolute right-[6%] top-[14%] hidden h-72 w-72"
        aria-hidden="true"
      >
        <div className="absolute inset-0 rounded-full border border-white/20" />
        <div className="absolute inset-10 rounded-full border border-dashed border-white/25" />
        <div className="absolute inset-20 rounded-full border border-white/15" />
        <div className="orbit-counter absolute inset-0">
          <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.9)]" />
          <span className="absolute bottom-0 right-[18%] h-2 w-2 rounded-full bg-silver/80" />
          <span className="absolute left-[15%] top-[30%] h-1.5 w-1.5 rounded-full bg-silver/60" />
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1500px] flex-col items-center px-6 pb-10 pt-28 text-center sm:px-10 lg:pb-16">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
          Serving Colorado &amp; Beyond
        </p>
        <h1
          ref={headRef}
          className="max-w-6xl font-display text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-white opacity-0 sm:text-6xl lg:text-7xl xl:text-[100px]"
        >
          Precision Drone Services.{' '}
          <span className="text-silver">Smarter Decisions.</span>
        </h1>
        <p
          ref={subRef}
          className="mt-7 max-w-2xl text-sm leading-relaxed text-white/90 opacity-0 sm:text-base"
        >
          Advanced drone services for agriculture and construction. EDGE Drone Services helps
          growers, ranchers, and construction professionals gain valuable aerial insights through
          accuracy, compliance, and timely service.
        </p>
        <div ref={ctaRef} className="mt-8 flex w-full flex-col justify-center gap-3 opacity-0 sm:w-auto sm:flex-row">
          <Link
            to="/contact"
            className="group relative overflow-hidden rounded-full bg-white px-8 py-4 text-center font-display text-sm font-semibold text-ink transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="relative z-10">Request a Consultation</span>
          </Link>
          <Link
            to="/agriculture"
            className="rounded-full border border-white/70 px-8 py-4 text-center font-display text-sm font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-ink"
          >
            Explore Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Helmet>
        <title>EDGE Drone Services, LLC | Precision Drone Services in Colorado</title>
        <meta
          name="description"
          content="Precision drone services for agriculture and construction throughout Colorado and beyond. Serving ranchers, growers, and construction professionals. Call 720-438-9691."
        />
        <link rel="canonical" href="https://edgedroneservicesllc.com/" />
      </Helmet>

      <Hero />

      {/* Introduction */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-5 inline-block rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-medium text-charcoal/70">
              Who We Are
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              A Better Perspective. Better Decisions.
            </h2>
          </Reveal>
          <div className="grid items-stretch gap-4 lg:grid-cols-2">
          <Reveal className="flex flex-col justify-center rounded-[28px] bg-white p-8 sm:p-12">
            <p className="mt-6 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              At EDGE Drone Services, we believe better information leads to smarter decisions. We
              provide precision drone services with a focus on agriculture and construction,
              helping our clients gain a clearer perspective of their land, operations, and
              projects.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              Through reliable service, attention to accuracy, and strong professional
              relationships, we help bring modern drone technology into real-world applications.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 font-display text-sm font-semibold text-white transition-all hover:gap-3"
            >
              Learn More About Us <ChevronRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={120} className="relative">
            <ParallaxImage
              src="/images/farmland-mountains.jpg"
              alt="Aerial view of a drone flying over lush farmland with a mountain backdrop."
              className="aspect-[4/3] h-full w-full"
            />
            <div className="absolute -bottom-6 -left-2 hidden rounded-2xl bg-ink px-8 py-6 sm:block">
              <p className="font-display text-2xl font-bold text-white">Colorado</p>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-silver/80">
                &amp; Beyond
              </p>
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      {/* Core Industries */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-5 inline-block rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-medium text-charcoal/70">
              Our Core Industries
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              Two Industries. One Standard: Precision.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <Reveal className="group relative overflow-hidden rounded-[28px] bg-ink">
              <img
                src="/images/drone-field-hills.jpg"
                alt="Drone flying over agricultural fields with hills in the background."
                loading="lazy"
                className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96"
              />
              <div className="p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <Sprout className="h-6 w-6 text-white" strokeWidth={2} />
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    Agriculture &amp; Precision Farming
                  </h3>
                </div>
                <p className="mt-4 text-base leading-relaxed text-silver/85">
                  Helping ranchers, grain producers, and row crop growers make more informed,
                  data-driven decisions with precision drone services.
                </p>
                <Link
                  to="/agriculture"
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-white bg-white px-6 py-3 font-display text-sm font-semibold text-ink transition-all duration-200 hover:bg-transparent hover:text-white"
                >
                  Explore Agriculture Services <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={120} className="group relative overflow-hidden rounded-[28px] bg-ink">
              <img
                src="/images/construction-aerial-2.jpg"
                alt="Aerial view of a bustling construction site with cranes and active work areas."
                loading="lazy"
                className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96"
              />
              <div className="p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <HardHat className="h-6 w-6 text-white" strokeWidth={2} />
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    Construction
                  </h3>
                </div>
                <p className="mt-4 text-base leading-relaxed text-silver/85">
                  Supporting construction professionals with drone-based aerial perspectives and
                  project-focused services.
                </p>
                <Link
                  to="/construction"
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-white bg-white px-6 py-3 font-display text-sm font-semibold text-ink transition-all duration-200 hover:bg-transparent hover:text-white"
                >
                  Explore Construction Services <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why EDGE */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-5 inline-block rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-medium text-charcoal/70">
              Why EDGE Drone Services?
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              Precision You Can Build On.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 60}
                className="group rounded-[28px] border border-white bg-white p-8 transition-all duration-300 hover:border-ink hover:shadow-[0_8px_30px_rgba(8,8,8,0.08)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink transition-colors duration-300 group-hover:bg-charcoal">
                  <item.icon className="h-5 w-5 text-white" strokeWidth={2} />
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="relative mx-3 overflow-hidden rounded-[30px] bg-ink py-20 sm:mx-5 lg:mx-6 lg:py-28">
        <div className="tech-grid absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-silver/70">
              How We Work
            </p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              A Simple, Professional Process
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 100} className="relative">
                <span className="font-display text-6xl font-extrabold text-white/15">{step.n}</span>
                <h3 className="mt-4 font-display text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver/80">{step.text}</p>
                {i < STEPS.length - 1 && (
                  <ChevronRight
                    className="absolute -right-5 top-8 hidden h-6 w-6 text-white/30 md:block"
                    aria-hidden="true"
                  />
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-5 inline-block rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-medium text-charcoal/70">
              Featured Work
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              Perspectives From the Field
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {GALLERY.map((img, i) => (
              <Reveal key={img.src} delay={(i % 3) * 70} className={i % 5 === 0 ? 'col-span-2 lg:col-span-1' : ''}>
                <div className="group relative overflow-hidden rounded-[26px]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      i % 5 === 0 ? 'aspect-[2/1] lg:aspect-[3/4]' : 'aspect-square'
                    }`}
                  />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/20" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-5 inline-block rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-medium text-charcoal/70">
              Testimonials
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              What Clients Value About Our Work
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal
                key={t.name}
                delay={i * 90}
                className="flex flex-col rounded-[28px] border border-white bg-white p-8 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(8,8,8,0.08)]"
              >
                <div className="flex gap-1" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-ink text-ink" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-charcoal/80">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <footer className="mt-6 border-t border-silver/60 pt-4">
                  <p className="font-display text-sm font-bold text-ink">{t.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-charcoal/55">{t.detail}</p>
                </footer>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal className="mb-12 text-center">
            <p className="mb-5 inline-block rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-medium text-charcoal/70">
              FAQ
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal>
            <Faq items={FAQS} />
          </Reveal>
        </div>
      </section>

      <FinalCta
        heading="Ready for a Better Perspective?"
        text="Let's discuss how precision drone services can support your agricultural or construction operations."
      />
    </>
  );
}
