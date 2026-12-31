import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS, NAV_LINKS, Logo } from '@/data/business';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 shadow-[0_4px_24px_rgba(8,8,8,0.08)] backdrop-blur-md'
          : 'bg-white'
      } border-b border-silver/60`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="EDGE Drone Services home">
          <Logo className="h-11 w-auto" dark />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative font-display text-sm font-semibold uppercase tracking-wide transition-colors duration-200 hover:text-ink ${
                  isActive ? 'text-ink' : 'text-charcoal/60'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-0.5 bg-ink transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={BUSINESS.phoneLink}
            className="flex items-center gap-2 text-sm font-semibold text-charcoal/70 transition-colors hover:text-ink"
          >
            <Phone className="h-4 w-4" strokeWidth={2.2} />
            {BUSINESS.phone}
          </a>
          <Link
            to="/contact"
            className="group relative overflow-hidden bg-ink px-6 py-3 font-display text-sm font-semibold uppercase tracking-wide text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="relative z-10">Request a Consultation</span>
            <span className="absolute inset-0 -translate-x-full bg-charcoal transition-transform duration-300 group-hover:translate-x-0" />
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={BUSINESS.phoneLink}
            aria-label={`Call ${BUSINESS.phone}`}
            className="flex h-11 w-11 items-center justify-center border border-silver text-ink transition-colors hover:bg-mist"
          >
            <Phone className="h-5 w-5" strokeWidth={2.2} />
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center border border-silver text-ink transition-colors hover:bg-mist"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 top-20 bottom-0 z-40 bg-white transition-transform duration-300 lg:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex h-full flex-col justify-between px-6 py-10" aria-label="Mobile navigation">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link, i) => (
              <NavLink
                key={link.path}
                to={link.path}
                style={{ transitionDelay: open ? `${i * 50}ms` : '0ms' }}
                className={({ isActive }) =>
                  `border-b border-silver/60 py-4 font-display text-2xl font-bold uppercase tracking-wide transition-all duration-300 ${
                    open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                  } ${isActive ? 'text-ink' : 'text-charcoal/60'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <Link
              to="/contact"
              className="bg-ink px-6 py-4 text-center font-display text-sm font-semibold uppercase tracking-wide text-white"
            >
              Request a Consultation
            </Link>
            <a
              href={BUSINESS.phoneLink}
              className="flex items-center justify-center gap-2 border border-ink px-6 py-4 font-display text-sm font-semibold uppercase tracking-wide text-ink"
            >
              <Phone className="h-4 w-4" strokeWidth={2.2} />
              {BUSINESS.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
