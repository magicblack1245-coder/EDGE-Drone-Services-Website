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

export function Logo({ className = 'h-12 w-12', dark = false }: LogoProps) {
  return (
    <span
      className={`relative inline-block aspect-square overflow-hidden ${className}`}
      role="img"
      aria-label="EDGE Drone Services logo"
    >
      <img
        src="https://cdn.builder.io/api/v1/image/assets%2F4140589c1b7b4aa4a21043cea2bafe4f%2F98ec69f32f2e4aae92db47d64bd225e3?format=webp&width=800&height=1200"
        alt=""
        className={`absolute left-1/2 top-1/2 h-[220%] w-[220%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover ${dark ? 'mix-blend-multiply' : 'mix-blend-screen invert'}`}
      />
    </span>
  );
}
