export const BUSINESS = {
  name: 'EDGE Drone Services, LLC',
  shortName: 'EDGE Drone Services',
  phone: '720-438-9691',
  phoneLink: 'tel:+17204389691',
  email: 'info@edgedroneservicesllc.com',
  emailLink: 'mailto:info@edgedroneservicesllc.com',
  location: 'Colorado and beyond',
  serviceArea: 'Serving Colorado & Beyond',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Agriculture', path: '/agriculture' },
  { label: 'Construction', path: '/construction' },
  { label: 'Contact', path: '/contact' },
];

export interface LogoProps {
  className?: string;
  dark?: boolean;
}

export function Logo({ className = 'h-12', dark = false }: LogoProps) {
  const main = dark ? '#080808' : '#FFFFFF';
  return (
    <svg
      viewBox="0 0 300 90"
      className={className}
      role="img"
      aria-label="EDGE Drone Services logo"
      fill="none"
    >
      <g stroke={main} strokeWidth="4" strokeLinecap="round">
        <line x1="32" y1="18" x2="52" y2="34" />
        <line x1="98" y1="18" x2="78" y2="34" />
        <line x1="32" y1="66" x2="52" y2="50" />
        <line x1="98" y1="66" x2="78" y2="50" />
      </g>
      <circle cx="28" cy="14" r="10" stroke={main} strokeWidth="4" fill="none" />
      <circle cx="102" cy="14" r="10" stroke={main} strokeWidth="4" fill="none" />
      <circle cx="28" cy="70" r="10" stroke={main} strokeWidth="4" fill="none" />
      <circle cx="102" cy="70" r="10" stroke={main} strokeWidth="4" fill="none" />
      <rect x="50" y="34" width="30" height="16" rx="3" fill={main} />
      <text
        x="126"
        y="42"
        fontFamily="Archivo, sans-serif"
        fontWeight="800"
        fontSize="30"
        fill={main}
        letterSpacing="1"
      >
        EDGE
      </text>
      <text
        x="126"
        y="64"
        fontFamily="Inter, sans-serif"
        fontWeight="600"
        fontSize="14"
        fill={main}
        letterSpacing="4"
      >
        DRONE SERVICES
      </text>
    </svg>
  );
}
