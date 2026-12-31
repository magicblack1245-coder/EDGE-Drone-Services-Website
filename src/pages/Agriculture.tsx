import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Sprout, Eye, Tractor, Wheat, BarChart3, ChevronRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Faq from '@/components/Faq';
import FinalCta from '@/components/FinalCta';
import ParallaxImage from '@/components/ParallaxImage';

const SOLUTIONS = [
  {
    icon: Sprout,
    title: 'Precision Agriculture',
    text: 'Drone technology can support more informed agricultural decisions through detailed aerial perspectives and project-specific data — giving you a clearer picture of your land and how it is performing.',
    image: '/images/drone-field-hills.jpg',
    alt: 'Drone flying above a lush agricultural field with rolling hills in the background.',
  },
  {
    icon: Eye,
    title: 'Crop & Field Insights',
    text: 'Aerial views and field-focused visual information help growers better understand their agricultural operations — from observing crop conditions across large acreage to reviewing how individual fields compare.',
    image: '/images/wheat-tractor.jpg',
    alt: 'Aerial view of a tractor working through a golden wheat field at harvest.',
  },
  {
    icon: Tractor,
    title: 'Ranch & Land Overview',
    text: 'Aerial drone perspectives help ranchers observe and understand larger areas of land — from checking on cattle and rangeland to reviewing fencing, water sources, and terrain across the operation.',
    image: '/images/cattle-plains.jpg',
    alt: 'Aerial view of cattle grazing on open plains with rock formations in the distance.',
  },
  {
    icon: Wheat,
    title: 'Grain & Row Crop Operations',
    text: 'Grain producers and row crop growers can benefit from timely aerial views of their fields throughout the growing season — supporting planning, monitoring, and day-to-day operational decisions.',
    image: '/images/hay-bales-2.jpg',
    alt: 'Drone view of hay bales casting shadows across arable farmland.',
  },
  {
    icon: BarChart3,
    title: 'Data-Driven Decision Support',
    text: 'Accurate aerial information contributes to smarter operational planning. We work with you to define the perspective and information you need, then deliver it reliably and on schedule.',
    image: '/images/plowed-fields.jpg',
    alt: 'Aerial panorama of green and freshly plowed fields divided by a rural road.',
  },
];

const FAQS = [
  {
    q: 'Which agricultural clients do you serve?',
    a: 'We work with ranchers, grain producers, and row crop growers throughout Colorado and beyond, adapting our approach to the needs of each operation.',
  },
  {
    q: 'Can you fly over large or remote acreage?',
    a: 'Yes. Aerial drone services are well suited to observing large and remote areas of farmland and rangeland. Contact us to discuss your property and project requirements.',
  },
  {
    q: 'When is the best time to schedule drone services for my fields?',
    a: 'It depends on your goals and the season. Many producers find value in periodic flights throughout the growing season. We will help you determine the right timing during your consultation.',
  },
  {
    q: 'Do you offer spraying or treatment services?',
    a: 'We focus on precision drone services and aerial insights. Contact us to discuss your specific needs and we will let you know how we can help.',
  },
  {
    q: 'How do I get a quote for my operation?',
    a: 'Call us at 720-438-9691 or submit a consultation request. Share your location and what you are hoping to learn, and we will recommend an approach and pricing.',
  },
];

export default function Agriculture() {
  return (
    <>
      <Helmet>
        <title>Agricultural Drone Services in Colorado | EDGE Drone Services, LLC</title>
        <meta
          name="description"
          content="Precision agriculture drone services for ranchers, grain producers, and row crop growers across Colorado and beyond. Gain a smarter perspective of your fields. Call 720-438-9691."
        />
        <link rel="canonical" href="https://edgedroneservicesllc.com/agriculture" />
      </Helmet>

      <PageHero
        title="A Smarter Perspective for Agriculture"
        subtitle="Precision drone services designed to support ranchers, grain producers, and row crop growers across Colorado and beyond."
        image="/images/wheat-field-wide.jpg"
      />

      {/* Solutions */}
      <section className="bg-mist py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="mb-5 inline-block rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-medium text-charcoal/70">
              Agricultural Drone Solutions
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              Built Around the Needs of Working Farms and Ranches
            </h2>
          </Reveal>
          <div className="mt-14 space-y-6 lg:space-y-8">
            {SOLUTIONS.map((s, i) => (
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
                    Discuss Your Project <ChevronRight className="h-4 w-4" />
                  </Link>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width parallax banner */}
      <section className="bg-white px-3 py-3 sm:px-6 sm:py-6">
        <div className="relative isolate mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] lg:rounded-[2.5rem]">
        <ParallaxImage
          src="/images/rice-terraces.jpg"
          alt="Aerial drone view of terraced farmland in mountainous countryside."
          className="h-[60vh] min-h-[22rem] w-full"
          speed={0.35}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-ink/55">
          <Reveal className="px-4 text-center">
            <p className="mx-auto max-w-3xl font-display text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-5xl">
              Every Acre Tells a Story From Above.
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
              Agriculture Drone Service Questions
            </h2>
          </Reveal>
          <Reveal>
            <Faq items={FAQS} />
          </Reveal>
        </div>
      </section>

      <FinalCta
        heading="Bring a Better Perspective to Your Fields."
        text="Contact EDGE Drone Services to discuss precision drone services for your farm or ranch."
      />
    </>
  );
}
