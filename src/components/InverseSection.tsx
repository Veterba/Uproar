import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { EASE_APPLE, fadeUp, inViewOnce, reducedVariants } from '../lib/motion';

type Block = {
  label: string;
  sublabel: string;
  pct: number; // 0..100
  tone: 'mute' | 'beige' | 'warm';
};

const generic: Block[] = [
  { label: '99%', sublabel: 'Internet data', pct: 99, tone: 'mute' },
  { label: '1%', sublabel: 'Your context', pct: 1, tone: 'beige' },
];

const uproar: Block[] = [
  { label: '70%', sublabel: 'Your company', pct: 70, tone: 'beige' },
  { label: '30%', sublabel: 'Industry context', pct: 30, tone: 'mute' },
];

function toneClass(tone: Block['tone']) {
  if (tone === 'beige') return 'bg-[#E8E0CE]';
  if (tone === 'warm') return 'bg-warm/15';
  return 'bg-[#ECECEA]';
}

function Stack({
  title,
  blocks,
  highlightTop,
  delayBase = 0,
}: {
  title: string;
  blocks: Block[];
  highlightTop?: boolean;
  delayBase?: number;
}) {
  const reduced = useReducedMotion();
  const total = 360; // px height on desktop
  return (
    <div className="flex flex-col items-center">
      <p className="text-[12px] uppercase tracking-[0.18em] text-mute mb-4">{title}</p>
      <div
        className="flex w-full max-w-[260px] flex-col gap-1.5"
        style={{ height: total }}
      >
        {blocks.map((b, i) => {
          const heightPx = Math.max(28, (b.pct / 100) * total);
          const isFirst = i === 0;
          const shouldUnderline = highlightTop && isFirst;
          return (
            <motion.div
              key={b.sublabel}
              initial={{ height: reduced ? heightPx : 0 }}
              whileInView={{ height: heightPx }}
              viewport={inViewOnce}
              transition={{
                duration: reduced ? 0.01 : 1.1,
                ease: EASE_APPLE,
                delay: reduced ? 0 : delayBase + i * 0.15,
              }}
              className={`relative w-full overflow-hidden rounded-2xl ${toneClass(b.tone)}`}
            >
              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5">
                <div className="flex items-baseline gap-2">
                  <span
                    className="font-semibold tracking-tight text-ink"
                    style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}
                  >
                    {b.label}
                  </span>
                  <span className="text-[13px] text-mute">{b.sublabel}</span>
                </div>
                {shouldUnderline && (
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={inViewOnce}
                    transition={{
                      duration: 0.8,
                      ease: EASE_APPLE,
                      delay: reduced ? 0 : delayBase + 1.0,
                    }}
                    style={{ originX: 0 }}
                    className="mt-2 block h-[2px] w-16 bg-warm"
                    aria-hidden
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function InverseSection() {
  const reduced = useReducedMotion();
  const variants = reduced ? reducedVariants : fadeUp;

  return (
    <section id="inverse" className="relative bg-bgAlt px-6 py-32 md:py-48">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="The architectural inverse"
          title="We flipped the ratio."
          subtitle={
            <>
              Every other AI is 99% the internet. We made it{' '}
              <span className="text-ink">70% you.</span>
            </>
          }
        />

        <div className="mt-16 md:mt-20 grid grid-cols-2 gap-8 md:gap-20">
          <Stack title="Generic AI" blocks={generic} />
          <Stack title="Uproar AI" blocks={uproar} highlightTop delayBase={0.6} />
        </div>

        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
          variants={variants}
          className="mx-auto mt-16 max-w-2xl text-center text-[15px] md:text-lg leading-relaxed text-ink/80"
        >
          The result is an AI that doesn’t act like the company — it{' '}
          <span className="text-ink font-medium">is</span> the company, in voice, knowledge,
          and behavior. All training and inference happen on Uproar’s own infrastructure in
          Norway. Client data never leaves the EU and is never used to train models for other
          clients.
        </motion.p>
      </div>
    </section>
  );
}
