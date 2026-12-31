import { Helmet } from 'react-helmet-async';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { BUSINESS } from '@/data/business';

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | EDGE Drone Services, LLC</title>
        <meta
          name="description"
          content="Privacy policy for EDGE Drone Services, LLC — how we handle information you share through our website and communications."
        />
        <link rel="canonical" href="https://edgedroneservicesllc.com/privacy-policy" />
      </Helmet>

      <PageHero
        title="Privacy Policy"
        subtitle="How EDGE Drone Services, LLC handles the information you share with us."
        image="/images/drone-sky.jpg"
      />

      <section className="bg-mist py-20 lg:py-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal className="space-y-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
            <div className="rounded-[2rem] bg-white p-7 sm:p-10">
              <h2 className="font-display text-xl font-medium text-ink sm:text-2xl">Overview</h2>
              <p className="mt-3">
                EDGE Drone Services, LLC (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;)
                respects your privacy. This policy describes the information we collect through our
                website and how we use it. By using this website, you agree to the practices
                described below.
              </p>
            </div>
            <div className="rounded-[2rem] bg-white p-7 sm:p-10">
              <h2 className="font-display text-xl font-medium text-ink sm:text-2xl">Information We Collect</h2>
              <p className="mt-3">
                When you contact us through our inquiry form, by phone, or by email, we collect the
                information you choose to provide, such as your name, business or organization
                name, phone number, email address, project location, industry, and project
                description. We use this information solely to respond to your inquiry and discuss
                potential services.
              </p>
            </div>
            <div className="rounded-[2rem] bg-white p-7 sm:p-10">
              <h2 className="font-display text-xl font-medium text-ink sm:text-2xl">How We Use Information</h2>
              <p className="mt-3">
                We use the information you provide to respond to your requests, communicate about
                your project, and provide quotes or proposals. We do not sell, rent, or trade your
                personal information to third parties.
              </p>
            </div>
            <div className="rounded-[2rem] bg-white p-7 sm:p-10">
              <h2 className="font-display text-xl font-medium text-ink sm:text-2xl">Communications</h2>
              <p className="mt-3">
                If you contact us, we may follow up by phone, text message, or email using the
                contact details you provide, according to your preferred contact method.
              </p>
            </div>
            <div className="rounded-[2rem] bg-white p-7 sm:p-10">
              <h2 className="font-display text-xl font-medium text-ink sm:text-2xl">Website Analytics</h2>
              <p className="mt-3">
                Our website may use standard analytics tools to understand how visitors use the
                site, such as which pages are viewed. This information is collected in aggregate
                and is not used to personally identify you.
              </p>
            </div>
            <div className="rounded-[2rem] bg-white p-7 sm:p-10">
              <h2 className="font-display text-xl font-medium text-ink sm:text-2xl">Data Retention</h2>
              <p className="mt-3">
                We retain inquiry information only as long as needed to respond to your request and
                for reasonable business record-keeping purposes.
              </p>
            </div>
            <div className="rounded-[2rem] bg-white p-7 sm:p-10">
              <h2 className="font-display text-xl font-medium text-ink sm:text-2xl">Contact Us</h2>
              <p className="mt-3 break-words">
                If you have questions about this privacy policy or the information we hold about
                you, contact us at {BUSINESS.email} or call {BUSINESS.phone}.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
