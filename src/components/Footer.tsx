import { motion, useReducedMotion } from 'framer-motion';

const marqueeItems = [
  'Built in Norway',
  'Your voice. Your AI.',
  '70% you. 30% world. 100% yours.',
  'GDPR-native',
  'Trained on your data',
];

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Manifesto', href: '#' },
      { label: 'Careers', href: '#' },
    ],
  },
  {
    title: 'Product',
    links: [
      { label: 'AI Team', href: '#team' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Compare', href: '#compare' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Data sovereignty', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  },
];

function Marquee() {
  const reduced = useReducedMotion();
  const items = Array.from({ length: 4 }, () => marqueeItems).flat();

  return (
    <div className="relative overflow-hidden border-y border-rule bg-bg py-5">
      <motion.div
        className="flex w-max gap-12 whitespace-nowrap text-[12px] uppercase tracking-[0.18em] text-mute/70"
        animate={reduced ? undefined : { x: ['0%', '-50%'] }}
        transition={{
          duration: 40,
          ease: 'linear',
          repeat: Infinity,
        }}
        style={{ willChange: 'transform' }}
      >
        {items.map((t, i) => (
          <span key={`${t}-${i}`} className="flex items-center gap-12">
            {t}
            <span aria-hidden className="h-1 w-1 rounded-full bg-mute/40" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Footer() {
  return (
    <>
      <Marquee />
      <footer className="bg-[#0A0A0A] text-white/80">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="max-w-lg">
              <p className="text-2xl font-semibold tracking-tight text-white">Uproar</p>
              <p className="mt-6 text-[15px] leading-relaxed text-white/65">
                A third path — AI that doesn&rsquo;t replace humans, but learns from them and
                amplifies what they&rsquo;re already good at. So each company&rsquo;s voice
                still sounds different from its neighbour&rsquo;s, even when both use AI.
              </p>
              <p className="mt-10 text-[12px] uppercase tracking-[0.18em] text-white/40">
                © 2026 Uproar AS — Halden, Norway
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 lg:gap-10">
              {columns.map((col) => (
                <div key={col.title}>
                  <p className="text-[12px] uppercase tracking-[0.18em] text-white/40">
                    {col.title}
                  </p>
                  <ul className="mt-5 flex flex-col gap-3">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          className="text-[14px] text-white/75 transition-colors duration-300 ease-apple hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
