import { useEffect, useState } from 'react';
import clsx from 'clsx';
import Button from './ui/Button';

const links = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'AI Team', href: '#team' },
  { label: 'Pricing', href: '#contact' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
      <nav
        aria-label="Primary"
        className={clsx(
          'pointer-events-auto w-full max-w-3xl rounded-full border border-black/[0.04]',
          'backdrop-blur-xl bg-white/70 supports-[backdrop-filter]:bg-white/60',
          'transition-shadow duration-500 ease-apple',
          scrolled
            ? 'shadow-[0_10px_30px_-12px_rgba(10,10,10,0.18)]'
            : 'shadow-[0_2px_8px_-4px_rgba(10,10,10,0.06)]',
        )}
      >
        <div className="flex items-center justify-between gap-3 pl-5 pr-2 py-2">
          <a
            href="#top"
            className="text-[15px] font-semibold tracking-tight text-ink rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30"
          >
            Uproar
          </a>

          <ul className="hidden md:flex items-center gap-1 text-[13.5px] text-ink/80">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3 py-1.5 transition-colors duration-300 ease-apple hover:bg-black/[0.04] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <Button href="#contact" size="md" className="!px-5 !py-2 !text-[13.5px]">
            Book a call
          </Button>
        </div>
      </nav>
    </div>
  );
}
