import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import {
  EASE_APPLE,
  fadeUp,
  inViewOnce,
  reducedVariants,
  staggerContainer,
} from '../lib/motion';

const phases = [
  {
    n: '01',
    when: 'Week 1',
    name: 'Interview',
    body:
      'We meet with your team, map the data sources we’ll need, and agree on tone, terminology, and the use cases that actually matter.',
  },
  {
    n: '02',
    when: 'Weeks 2–4',
    name: 'Training',
    body:
      'The model is fine-tuned on your data, on our servers in Norway. No third-party APIs. Nothing leaves the EU.',
  },
  {
    n: '03',
    when: 'Weeks 5–6',
    name: 'Probation',
    body:
      'You test the AI under our guidance. We adjust. Like a new hire, it earns trust before it’s asked to handle anything that matters.',
  },
  {
    n: '04',
    when: 'Week 7+',
    name: 'Full hire',
    body:
      'It goes into daily use. We keep it learning from new company data — performance reviews, not patch notes.',
  },
];

export default function HowItWorks() {
  const reduced = useReducedMotion();
  const childVariant = reduced ? reducedVariants : fadeUp;

  return (
    <section id="how-it-works" className="relative bg-bgAlt px-6 py-32 md:py-48">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="How it works"
          title={
            <>
              We onboard an AI to your company.<br />Not the other way around.
            </>
          }
          subtitle="Four weeks, four phases. Like hiring."
        />

        <div className="relative mt-16">
          {/* Desktop connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={inViewOnce}
            transition={{ duration: 1.2, ease: EASE_APPLE, delay: 0.1 }}
            style={{ originX: 0 }}
            aria-hidden
            className="pointer-events-none hidden lg:block absolute left-10 right-10 top-[64px] h-px bg-rule"
          />

          <motion.ol
            initial="hidden"
            whileInView="show"
            viewport={inViewOnce}
            variants={staggerContainer(0.1, 0.2)}
            className="relative grid grid-cols-1 lg:grid-cols-4 gap-6"
          >
            {phases.map((p) => (
              <motion.li
                key={p.n}
                variants={childVariant}
                className="relative flex flex-col rounded-3xl bg-white p-7 md:p-8 shadow-[0_1px_2px_rgba(10,10,10,0.04)]"
              >
                <span
                  aria-hidden
                  className="absolute right-6 top-6 text-[12px] font-semibold tracking-[0.16em] text-warm"
                >
                  {p.n}
                </span>
                <span className="text-[12px] uppercase tracking-[0.16em] text-mute">
                  {p.when}
                </span>
                <h3 className="mt-3 text-2xl md:text-[28px] font-semibold tracking-tight text-ink">
                  {p.name}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink/75">{p.body}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
