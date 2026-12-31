import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  q: string;
  a: string;
}

export default function Faq({ items, dark = false }: { items: FaqItem[]; dark?: boolean }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    list.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div ref={listRef}>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <div className="divide-y divide-silver/60 border-y border-silver/60">
        {items.map((item, i) => {
          const isOpen = openIdx === i;
          return (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 40}ms` }}>
              <button
                onClick={() => setOpenIdx(isOpen ? null : i)}
                aria-expanded={isOpen}
                className={`flex w-full items-center justify-between gap-4 py-6 text-left transition-colors ${
                  dark ? 'text-white' : 'text-ink'
                }`}
              >
                <span className="font-display text-base font-semibold sm:text-lg">{item.q}</span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? 'rotate-180 border-ink bg-ink text-white'
                      : dark
                        ? 'border-white/30 text-white'
                        : 'border-silver text-ink'
                  }`}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>
              <div className={`faq-panel ${isOpen ? 'open' : ''}`}>
                <div>
                  <p
                    className={`pb-6 pr-12 text-sm leading-relaxed sm:text-base ${
                      dark ? 'text-silver/80' : 'text-charcoal/75'
                    }`}
                  >
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
