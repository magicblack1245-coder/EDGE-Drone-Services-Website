import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Crosshair, ShieldCheck, Clock, BarChart3, Handshake, ChevronRight, Sprout, HardHat } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Faq from '@/components/Faq';
import FinalCta from '@/components/FinalCta';
import ParallaxImage from '@/components/ParallaxImage';

const APPROACH = [
  {
    icon: Crosshair,
    title: 'Accuracy in Every Project',
    text: 'We approach each flight with a precision mindset, because the value of aerial information depends entirely on its accuracy.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible Operations',
    text: 'We operate with a compliance-conscious, responsible approach on every project, protecting your operation and ours.',
  },
  {
    icon: Clock,
    title: 'Timely Service',
    text: 'We understand that timing matters in agriculture and construction, and we prioritize responsive, dependable scheduling.',
  },
  {
    icon: Handshake,
    title: 'Lasting Relationships',
    text: 'We invest in understanding client requirements and building professional relationships that last beyond a single project.',
  },
];

const FAQS = [
  {
    q: 'Where is EDGE Drone Services based?',
    a: 'EDGE Drone Services, LLC is a Colorado-based drone service business serving Colorado and beyond, with a focus on agriculture and construction.',
  },
  {
    q: 'What types of clients do you work with?',
    a: 'We work with ranchers, grain producers, row crop growers, and construction professionals who want accurate aerial perspectives to support smarter decisions.',
  },
  {
    q: 'What makes EDGE different from other drone companies?',
    a: 'Our approach is built on accuracy, compliance-conscious operations, timely service, and strong professional relationships — with deep focus on agriculture and construction.',
  },
  {
    q: 'How do we begin working together?',
    a: 'Reach out by phone at 720-438-9691 or through our contact form. We will discuss your operation, your goals, and how drone services can support them.',
  },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | EDGE Drone Services, LLC — Colorado Drone Services</title>
        <meta
          name="description"
          content="Learn about EDGE Drone Services, LLC — a Colorado-based precision drone services company focused on agriculture and construction. Accuracy, compliance, and dependable client relationships."
        />
        <link rel="canonical" href="https://edgedroneservicesllc.com/about" />
      </Helmet>

      <PageHero
        title="About EDGE Drone Services"
        subtitle="Precision, relationships, and smarter decisions through professional drone services."
        image="/images/drone-tea-fields.jpg"
      />

      {/* Intro */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-charcoal/60">
              Who We Are
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Colorado-Based. Agriculture &amp; Construction Focused.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              EDGE Drone Services, LLC is a Colorado-based drone service business serving Colorado
              and beyond, with a primary focus on agriculture and construction. We help ranchers,
              growers, and construction professionals make better-informed decisions through
              precision drone services.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              We believe the best results come from combining modern drone technology with a
              genuine understanding of the industries we serve — and from treating every project
              as the start of a long-term professional relationship.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ParallaxImage
              src="/images/cowboy-ranch.jpg"
              alt="A rancher on horseback overlooking cattle on rural rangeland."
              className="aspect-[4/3] w-full"
            />
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-charcoal/60">
              Our Approach
            </p>
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              How We Work With Every Client
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {APPROACH.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 70}
                className="group border border-silver/70 bg-white p-8 transition-all duration-300 hover:border-ink hover:shadow-[0_8px_30px_rgba(8,8,8,0.08)]"
              >
                <div className="flex h-12 w-12 items-center justify-center bg-ink">
                  <item.icon className="h-5 w-5 text-white" strokeWidth={2} />
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="relative overflow-hidden bg-ink py-20 lg:py-28">
        <div className="tech-grid absolute inset-0 opacity-30" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: 'url(/images/farmland-aerial-1.jpg)' }}
          aria-hidden="true"
        />
        <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-silver/70">
            Our Mission
          </p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Helping Clients See More. Decide Smarter.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-silver/85 sm:text-lg">
            Our mission is to help ranchers, growers, and construction professionals make smarter
            decisions by providing precision-focused drone services built around accuracy,
            compliance, and dependable client relationships.
          </p>
        </Reveal>
      </section>

      {/* Industries */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-charcoal/60">
              Industries We Serve
            </p>
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              Focused on the Industries That Feed and Build
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <Reveal className="group overflow-hidden border border-silver/70">
              <div className="overflow-hidden">
                <img
                  src="/images/cattle-hillside.jpg"
                  alt="Aerial view of cattle grazing on a grassy hillside with mountains behind."
                  loading="lazy"
                  className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3">
                  <Sprout className="h-5 w-5 text-ink" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-bold text-ink">Agriculture</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                  Ranchers, grain producers, and row crop growers — gaining a clearer view of
                  their land and operations from above.
                </p>
                <Link
                  to="/agriculture"
                  className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-ink underline-offset-4 transition-all hover:gap-3 hover:underline"
                >
                  Agriculture Services <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={120} className="group overflow-hidden border border-silver/70">
              <div className="overflow-hidden">
                <img
                  src="/images/excavator-pit.jpg"
                  alt="Aerial view of an excavator working on a construction development site."
                  loading="lazy"
                  className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3">
                  <HardHat className="h-5 w-5 text-ink" strokeWidth={2.2} />
                  <h3 className="font-display text-xl font-bold text-ink">Construction</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                  Construction professionals and project teams — keeping projects visible,
                  documented, and moving forward.
                </p>
                <Link
                  to="/construction"
                  className="mt-5 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-ink underline-offset-4 transition-all hover:gap-3 hover:underline"
                >
                  Construction Services <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal className="mt-14 text-center">
            <Link
              to="/contact"
              className="inline-block bg-ink px-10 py-4 font-display text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:scale-[1.03] hover:bg-charcoal"
            >
              Let&apos;s Work Together
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal className="mb-12 text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-charcoal/60">
              FAQ
            </p>
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal>
            <Faq items={FAQS} />
          </Reveal>
        </div>
      </section>

      <FinalCta
        heading="Let's Discuss Your Operation."
        text="Call us or request a consultation to see how precision drone services can support your agricultural or construction work."
      />
    </>
  );
}
