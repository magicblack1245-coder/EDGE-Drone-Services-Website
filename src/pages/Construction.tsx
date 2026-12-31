import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { HardHat, Camera, Map, Mountain, Wrench, ChevronRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Faq from '@/components/Faq';
import FinalCta from '@/components/FinalCta';
import ParallaxImage from '@/components/ParallaxImage';

const SERVICES = [
  {
    icon: HardHat,
    title: 'Construction Site Aerial Views',
    text: 'Get aerial perspectives of construction locations and active project sites. A current view from above keeps owners, managers, and crews aligned on progress and site conditions.',
    image: '/images/construction-aerial-1.jpg',
    alt: 'Aerial view of an active construction site with heavy machinery and workers.',
  },
  {
    icon: Camera,
    title: 'Project Documentation',
    text: 'Drone-based visual documentation helps clients observe and review project conditions over time — creating a reliable visual record from groundbreaking to completion.',
    image: '/images/construction-cranes-2.jpg',
    alt: 'Aerial view of construction cranes on an active building site under a clear sky.',
  },
  {
    icon: Map,
    title: 'Site Overview',
    text: 'Aerial perspectives help construction professionals better understand larger project areas — layout, access, surroundings, and the relationship between different parts of the site.',
    image: '/images/construction-bridge.jpg',
    alt: 'Aerial view of a bridge construction site with highway traffic passing above.',
  },
  {
    icon: Mountain,
    title: 'Land & Development Perspectives',
    text: 'Viewing land and development areas from above provides valuable context for planning and communication — seeing terrain, boundaries, and existing conditions at a glance.',
    image: '/images/construction-mountain.jpg',
    alt: 'Aerial view of urban construction with cranes set against a mountain backdrop.',
  },
  {
    icon: Wrench,
    title: 'Project Support',
    text: 'Every construction project is different. Drone services can be tailored to the requirements of individual projects, schedules, and communication needs.',
    image: '/images/construction-machinery.jpg',
    alt: 'Aerial view of a busy construction site with heavy machinery and containers.',
  },
];

const FAQS = [
  {
    q: 'What construction drone services do you provide?',
    a: 'We provide aerial perspectives of construction sites, project documentation, site overviews, land and development views, and project support tailored to your requirements.',
  },
  {
    q: 'Do you provide surveying or engineering-certified data?',
    a: 'No. We provide visual aerial perspectives and project-focused drone services. We do not offer surveying, engineering certification, or similar specialized services.',
  },
  {
    q: 'How often can you document our project site?',
    a: 'Flight frequency is tailored to your project schedule. Many clients value recurring visits at key milestones. Contact us to set up a schedule that fits your timeline.',
  },
  {
    q: 'Can you share aerial views with our project stakeholders?',
    a: 'Yes. Aerial perspectives are an excellent communication tool for owners, investors, and project teams. Let us know your needs and we will tailor the service accordingly.',
  },
  {
    q: 'How do we get started?',
    a: 'Call 720-438-9691 or request a consultation through our contact form. Tell us about your project, location, and what you need to see from above.',
  },
];

export default function Construction() {
  return (
    <>
      <Helmet>
        <title>Construction Drone Services in Colorado | EDGE Drone Services, LLC</title>
        <meta
          name="description"
          content="Professional construction drone services in Colorado — aerial site views, project documentation, and land development perspectives. Request a consultation at 720-438-9691."
        />
        <link rel="canonical" href="https://edgedroneservicesllc.com/construction" />
      </Helmet>

      <PageHero
        title="Aerial Perspectives for Construction"
        subtitle="Professional drone services supporting construction projects with precision-focused aerial perspectives."
        image="/images/construction-aerial-2.jpg"
      />

      {/* Services */}
      <section className="bg-mist py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="mb-5 inline-block rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-medium text-charcoal/70">
              Construction Drone Services
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              Keep Your Project Visible From Groundbreak to Completion
            </h2>
          </Reveal>
          <div className="mt-14 space-y-6 lg:space-y-8">
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className={`grid items-center gap-4 rounded-[2rem] bg-white p-3 lg:grid-cols-2 lg:gap-12 lg:rounded-[2.5rem] lg:p-4 ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <Reveal>
                  <ParallaxImage src={s.image} alt={s.alt} className="isolate aspect-[4/3] w-full rounded-[1.5rem] lg:rounded-[2rem]" />
                </Reveal>
                <Reveal delay={100} className="px-4 py-6 sm:px-7 lg:px-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink">
                    <s.icon className="h-5 w-5 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-medium text-ink sm:text-3xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-charcoal/75">{s.text}</p>
                  <Link
                    to="/contact"
                    className="mt-7 inline-flex items-center gap-2 rounded-full border border-ink px-7 py-3 font-display text-sm font-medium text-ink transition-all duration-200 hover:bg-ink hover:text-white"
                  >
                    Request a Consultation <ChevronRight className="h-4 w-4" />
                  </Link>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="bg-white px-3 py-3 sm:px-6 sm:py-6">
        <div className="relative isolate mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] lg:rounded-[2.5rem]">
        <ParallaxImage
          src="/images/construction-industrial.jpg"
          alt="Aerial view of an industrial construction site with cranes and unfinished buildings."
          className="h-[60vh] min-h-[22rem] w-full"
          speed={0.35}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-ink/55">
          <Reveal className="px-4 text-center">
            <p className="mx-auto max-w-3xl font-display text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-5xl">
              See the Whole Site. See the Whole Picture.
            </p>
          </Reveal>
        </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20 lg:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal className="mb-12 text-center">
            <p className="mb-5 inline-block rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-medium text-charcoal/70">
              FAQ
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              Construction Drone Service Questions
            </h2>
          </Reveal>
          <Reveal>
            <Faq items={FAQS} />
          </Reveal>
        </div>
      </section>

      <FinalCta
        heading="Get a Clearer View of Your Next Project."
        text="Contact EDGE Drone Services to discuss drone services tailored to your construction project."
      />
    </>
  );
}
