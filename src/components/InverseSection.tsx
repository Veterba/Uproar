import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { EASE_APPLE, fadeUp, inViewOnce, reducedVariants } from '../lib/motion';

const COLUMN_HEIGHT = 'h-[420px] sm:h-[460px] md:h-[520px]';

function BarBlock({
  flex,
  bg,
  delay,
  reduced,
  children,
  className,
}: {
  flex: number;
  bg: string;
  delay: number;
  reduced: boolean | null;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { scaleY: 0, opacity: 0 }}
      whileInView={reduced ? { opacity: 1 } : { scaleY: 1, opacity: 1 }}
      viewport={inViewOnce}
      transition={{ duration: reduced ? 0.01 : 0.9, ease: EASE_APPLE, delay }}
      style={{ flex, background: bg, transformOrigin: 'bottom' }}
      className={`relative w-full ${className ?? ''}`}
    >
      {children}
    </motion.div>
  );
}

function GenericStack({ reduced }: { reduced: boolean | null }) {
  return (
    <div className="flex flex-col items-stretch">
      <p className="text-[12px] uppercase tracking-[0.18em] text-mute mb-4">Generic AI</p>
      <div className={`flex flex-col ${COLUMN_HEIGHT} w-full rounded-3xl overflow-hidden`}>
        <BarBlock flex={99} bg="#E8E8E5" delay={0.05} reduced={reduced} className="flex items-end">
          <div className="p-6 sm:p-7">
            <div
              className="font-semibold tracking-tight text-ink"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3rem)', lineHeight: 1 }}
            >
              99%
            </div>
            <div className="mt-1.5 text-[13px] text-mute">Internet data</div>
          </div>
        </BarBlock>
        {/* 1% strip — no label inside; label sits outside below */}
        <BarBlock flex={1} bg="#C2410C" delay={0.55} reduced={reduced} />
      </div>

      {/* Outside label for the 1% strip */}
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
        whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
        viewport={inViewOnce}
        transition={{ duration: reduced ? 0.01 : 0.6, ease: EASE_APPLE, delay: 0.95 }}
        className="mt-3 ml-2 flex items-center gap-2"
      >
        <span aria-hidden className="h-px w-3 bg-warm" />
        <span className="text-[13px] text-mute">
          <span className="font-semibold text-ink">1%</span> Your context
        </span>
      </motion.div>
    </div>
  );
}

function UproarStack({ reduced }: { reduced: boolean | null }) {
  return (
    <div className="flex flex-col items-stretch">
      <p className="text-[12px] uppercase tracking-[0.18em] text-mute mb-4">Uproar AI</p>
      <div className={`flex flex-col ${COLUMN_HEIGHT} w-full rounded-3xl overflow-hidden`}>
        <BarBlock flex={70} bg="#E8E0CE" delay={0.25} reduced={reduced} className="flex items-end">
          <div className="p-6 sm:p-7">
            <div className="flex items-baseline gap-3">
              <span
                className="font-semibold tracking-tight text-ink"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3rem)', lineHeight: 1 }}
              >
                70%
              </span>
              <span className="text-[13px] text-mute">Your company</span>
            </div>
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={inViewOnce}
              transition={{ duration: 0.8, ease: EASE_APPLE, delay: 1.15 }}
              style={{ originX: 0 }}
              className="mt-3 block h-[2px] w-16 bg-warm"
              aria-hidden
            />
          </div>
        </BarBlock>
        <BarBlock flex={30} bg="#ECECEA" delay={0.45} reduced={reduced} className="flex items-end">
          <div className="p-6 sm:p-7">
            <div className="flex items-baseline gap-3">
              <span
                className="font-semibold tracking-tight text-ink"
                style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', lineHeight: 1 }}
              >
                30%
              </span>
              <span className="text-[13px] text-mute">Industry context</span>
            </div>
          </div>
        </BarBlock>
      </div>
      {/* Spacer to match the height of the GenericStack's outside label row */}
      <div aria-hidden className="mt-3 h-[18px]" />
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

        <div className="mt-16 md:mt-20 grid grid-cols-2 gap-6 md:gap-12">
          <GenericStack reduced={reduced} />
          <UproarStack reduced={reduced} />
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
