import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS, NAV_LINKS, Logo } from '@/data/business';

export default function Footer() {
  return (
    <footer className="relative mx-3 mb-3 overflow-hidden rounded-[30px] bg-ink text-white sm:mx-5 lg:mx-6">
      <div className="tech-grid absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="inline-block bg-ink p-2">
              <Logo className="h-16 w-auto" />
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-silver/80">
              Precision drone services for agriculture and construction throughout Colorado and
              beyond. Accuracy, compliance, and timely service on every project.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-silver/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-sm text-silver/80 transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/agriculture"
                  className="text-sm text-silver/80 transition-colors hover:text-white"
                >
                  Agriculture Drone Services
                </Link>
              </li>
              <li>
                <Link
                  to="/construction"
                  className="text-sm text-silver/80 transition-colors hover:text-white"
                >
                  Construction Drone Services
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-silver/80 transition-colors hover:text-white"
                >
                  Request a Consultation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white">
              Contact
            </h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={BUSINESS.phoneLink}
                  className="flex items-center gap-3 text-sm text-silver/80 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                  {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailLink}
                  className="flex items-center gap-3 text-sm text-silver/80 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-silver/80">
                <MapPin className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                {BUSINESS.serviceArea}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="text-center text-sm text-silver/60">
            &copy; 2026 EDGE Drone Services, LLC. All Rights Reserved.
          </p>
          <p className="mt-3 text-center text-xs text-silver/70">
            Made By{' '}
            <a
              href="https://vizentrasolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-silver/60 underline-offset-4 transition-all hover:text-white hover:underline"
            >
              Vizentra Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
