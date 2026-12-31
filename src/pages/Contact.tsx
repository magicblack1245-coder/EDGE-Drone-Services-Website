import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Faq from '@/components/Faq';
import { BUSINESS } from '@/data/business';

const inputClasses =
  'w-full rounded-2xl border border-silver bg-white px-4 py-3 text-sm text-ink placeholder:text-charcoal/40 outline-none transition-colors focus:border-ink focus:ring-1 focus:ring-ink';

const labelClasses = 'mb-2 block font-display text-sm font-medium text-charcoal';

interface FormState {
  fullName: string;
  business: string;
  phone: string;
  email: string;
  zip: string;
  industry: string;
  serviceType: string;
  description: string;
  contactMethod: string;
}

const initialForm: FormState = {
  fullName: '',
  business: '',
  phone: '',
  email: '',
  zip: '',
  industry: '',
  serviceType: '',
  description: '',
  contactMethod: '',
};

const FAQS = [
  {
    q: 'What information should I include in my inquiry?',
    a: 'The most helpful details are your location, your industry, and a short description of what you would like to see or learn from a drone perspective. We will follow up to fill in the rest.',
  },
  {
    q: 'How quickly will you respond?',
    a: 'We prioritize timely service and typically respond to inquiries promptly during business hours. For urgent needs, calling 720-438-9691 is fastest.',
  },
  {
    q: 'Do you travel outside of Colorado?',
    a: 'Yes. While Colorado is our home base, we serve clients beyond Colorado as project needs require. Contact us to discuss your location.',
  },
  {
    q: 'Is there a cost to discuss a project?',
    a: 'No. The initial consultation is a conversation about your needs and how drone services could support them. We will provide a clear proposal before any work begins.',
  },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const validate = (): boolean => {
    const err: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) err.fullName = 'Please enter your full name.';
    if (!form.phone.trim()) err.phone = 'Please enter your phone number.';
    if (!form.email.trim()) err.email = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Please enter a valid email address.';
    if (!form.zip.trim()) err.zip = 'Please enter your project ZIP code.';
    if (!form.industry) err.industry = 'Please select an industry.';
    if (!form.description.trim()) err.description = 'Please describe your project.';
    if (!form.contactMethod) err.contactMethod = 'Please select a preferred contact method.';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Project Inquiry — ${form.industry} — ${form.fullName}`);
    const body = encodeURIComponent(
      [
        `Full Name: ${form.fullName}`,
        `Business / Organization: ${form.business || '—'}`,
        `Phone: ${form.phone}`,
        `Email: ${form.email}`,
        `Location / Project ZIP: ${form.zip}`,
        `Industry: ${form.industry}`,
        `Type of Drone Services Needed: ${form.serviceType || '—'}`,
        `Preferred Contact Method: ${form.contactMethod}`,
        '',
        'Project Description:',
        form.description,
      ].join('\n')
    );
    window.location.href = `${BUSINESS.emailLink}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | EDGE Drone Services, LLC — Request a Consultation</title>
        <meta
          name="description"
          content="Contact EDGE Drone Services, LLC for precision drone services in Colorado and beyond. Call 720-438-9691 or email info@edgedroneservicesllc.com to request a consultation."
        />
        <link rel="canonical" href="https://edgedroneservicesllc.com/contact" />
      </Helmet>

      <PageHero
        title="Let's Discuss Your Project"
        subtitle="Looking for precision drone services for agriculture or construction? Get in touch with EDGE Drone Services to discuss your needs."
        image="/images/drone-hover.jpg"
      />

      {/* Contact details + form */}
      <section className="bg-mist py-20 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-14 lg:px-8">
          <Reveal>
            <p className="mb-5 inline-block rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-medium text-charcoal/70">
              Get In Touch
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              We Are Ready to Hear About Your Project
            </h2>
            <ul className="mt-10 space-y-4">
              <li className="break-words rounded-[1.75rem] bg-white p-6">
                <p className="text-xs font-medium text-charcoal/70">Business</p>
                <p className="mt-2 font-display text-base font-medium text-ink sm:text-lg">{BUSINESS.name}</p>
              </li>
              <li className="break-words rounded-[1.75rem] bg-white p-6">
                <p className="text-xs font-medium text-charcoal/70">Location</p>
                <a href="https://www.google.com/maps/place/Colorado" target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-3 font-display text-base font-medium text-ink sm:text-lg transition-colors hover:text-charcoal">
                  <MapPin className="h-5 w-5 shrink-0" strokeWidth={2} />
                  {BUSINESS.location}
                </a>
              </li>
              <li className="break-words rounded-[1.75rem] bg-white p-6">
                <p className="text-xs font-medium text-charcoal/70">Phone</p>
                <a href={BUSINESS.phoneLink} className="mt-2 flex items-center gap-3 font-display text-base font-medium text-ink sm:text-lg transition-colors hover:text-charcoal">
                  <Phone className="h-5 w-5 shrink-0" strokeWidth={2} />
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="break-words rounded-[1.75rem] bg-white p-6">
                <p className="text-xs font-medium text-charcoal/70">Email</p>
                <a href={BUSINESS.emailLink} className="mt-2 flex items-center gap-3 font-display text-base font-medium text-ink sm:text-lg transition-colors hover:text-charcoal">
                  <Mail className="h-5 w-5 shrink-0" strokeWidth={2} />
                  {BUSINESS.email}
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center rounded-[2rem] bg-white p-8 sm:p-12 lg:rounded-[2.5rem] text-center">
                <CheckCircle2 className="h-16 w-16 text-ink" strokeWidth={1.5} />
                <h3 className="mt-6 font-display text-2xl font-medium text-ink">Inquiry Ready to Send</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/70">
                  Thank you, {form.fullName.split(' ')[0]}. Your email client has been opened with
                  your project inquiry addressed to {BUSINESS.email}. If it did not open
                  automatically, call us at{' '}
                  <a href={BUSINESS.phoneLink} className="font-semibold underline">{BUSINESS.phone}</a>.
                </p>
                <button
                  onClick={() => {
                    setForm(initialForm);
                    setSubmitted(false);
                  }}
                  className="mt-8 rounded-full border border-ink px-7 py-3 font-display text-sm font-medium text-ink transition-all hover:bg-ink hover:text-white"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="rounded-[2rem] bg-white p-6 sm:p-10 lg:rounded-[2.5rem]">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className={labelClasses}>Full Name *</label>
                    <input id="fullName" type="text" value={form.fullName} onChange={set('fullName')} className={inputClasses} placeholder="John Smith" />
                    {errors.fullName && <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="business" className={labelClasses}>Business / Organization</label>
                    <input id="business" type="text" value={form.business} onChange={set('business')} className={inputClasses} placeholder="Optional" />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClasses}>Phone Number *</label>
                    <input id="phone" type="tel" value={form.phone} onChange={set('phone')} className={inputClasses} placeholder="(720) 000-0000" />
                    {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClasses}>Email Address *</label>
                    <input id="email" type="email" value={form.email} onChange={set('email')} className={inputClasses} placeholder="you@example.com" />
                    {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="zip" className={labelClasses}>Location / Project ZIP Code *</label>
                    <input id="zip" type="text" value={form.zip} onChange={set('zip')} className={inputClasses} placeholder="80xxx" />
                    {errors.zip && <p className="mt-1.5 text-xs text-red-600">{errors.zip}</p>}
                  </div>
                  <div>
                    <label htmlFor="industry" className={labelClasses}>Industry *</label>
                    <select id="industry" value={form.industry} onChange={set('industry')} className={inputClasses}>
                      <option value="">Select an industry</option>
                      <option value="Agriculture">Agriculture</option>
                      <option value="Construction">Construction</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.industry && <p className="mt-1.5 text-xs text-red-600">{errors.industry}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="serviceType" className={labelClasses}>Type of Drone Services Needed</label>
                    <input id="serviceType" type="text" value={form.serviceType} onChange={set('serviceType')} className={inputClasses} placeholder="e.g. Field overview, project documentation, land views" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="description" className={labelClasses}>Project Description *</label>
                    <textarea id="description" value={form.description} onChange={set('description')} rows={5} className={inputClasses} placeholder="Tell us about your property, project, or operation and what you'd like to learn" />
                    {errors.description && <p className="mt-1.5 text-xs text-red-600">{errors.description}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <span className={labelClasses}>Preferred Contact Method *</span>
                    <div className="flex flex-wrap gap-6">
                      {['Phone Call', 'Email', 'Text Message'].map((m) => (
                        <label key={m} className="flex cursor-pointer items-center gap-2 text-sm text-charcoal">
                          <input
                            type="radio"
                            name="contactMethod"
                            value={m}
                            checked={form.contactMethod === m}
                            onChange={set('contactMethod')}
                            className="h-4 w-4 accent-black"
                          />
                          {m}
                        </label>
                      ))}
                    </div>
                    {errors.contactMethod && <p className="mt-1.5 text-xs text-red-600">{errors.contactMethod}</p>}
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 font-display text-sm font-medium text-white transition-all duration-200 hover:scale-[1.01] hover:bg-charcoal sm:w-auto"
                >
                  <Send className="h-4 w-4" strokeWidth={2.2} />
                  Send Project Inquiry
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* Service area + map */}
      <section className="bg-white py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="mb-5 inline-block rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-medium text-charcoal/70">
              Service Area
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-5xl">
              {BUSINESS.serviceArea}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/75">
              EDGE Drone Services provides precision drone services throughout Colorado and
              beyond. Contact us to discuss your project location and service requirements.
            </p>
          </Reveal>
          <Reveal delay={120} className="isolate mt-12 overflow-hidden rounded-[2rem] bg-mist lg:rounded-[2.5rem]">
            <iframe
              title="EDGE Drone Services service area map — Colorado"
              src="https://www.google.com/maps?q=Colorado,USA&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[420px] w-full border-0 grayscale-[35%]"
              allowFullScreen
            />
          </Reveal>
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
              Contact &amp; Scheduling Questions
            </h2>
          </Reveal>
          <Reveal>
            <Faq items={FAQS} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
