import { motion, useReducedMotion } from 'framer-motion';
import { Receipt, MessageSquareOff, Shuffle, ShieldAlert } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import Card from './ui/Card';
import {
  fadeUp,
  inViewOnce,
  reducedVariants,
  staggerContainer,
} from '../lib/motion';

type Item = {
  icon: typeof Receipt;
  title: string;
  body: string;
  tint: string;
  ink: string;
};

const items: Item[] = [
  {
    icon: Receipt,
    title: 'The prompt tax',
    body:
      'Employees waste time re-explaining their business to the AI in every conversation. Same context, retyped a hundred times a week.',
    tint: 'rgba(194, 65, 12, 0.10)', // warm
    ink: '#C2410C',
  },
  {
    icon: MessageSquareOff,
    title: 'Voice collapse',
    body:
      'AI-generated content sounds the same across all companies — the “delve / tapestry / in today’s fast-paced world” problem.',
    tint: 'rgba(37, 99, 235, 0.10)', // cool
    ink: '#2563EB',
  },
  {
    icon: Shuffle,
    title: 'Inconsistency',
    body:
      'Every employee prompts differently, so output varies wildly. The brand voice depends on who happened to type that day.',
    tint: 'rgba(109, 40, 217, 0.10)', // purple
    ink: '#6D28D9',
  },
  {
    icon: ShieldAlert,
    title: 'Trust gap',
    body:
      'Companies fear sending sensitive data to OpenAI or Anthropic, so they withhold the most valuable context — and the AI gets less useful.',
    tint: 'rgba(10, 10, 10, 0.06)',
    ink: '#0A0A0A',
  },
];

export default function ProblemSection() {
  const reduced = useReducedMotion();
  const childVariant = reduced ? reducedVariants : fadeUp;

  return (
    <section id="problem" className="relative px-6 py-32 md:py-48">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="The problem"
          title={
            <>
              The four hidden costs<br />of generic AI.
            </>
          }
          subtitle="Most companies feel them daily — but can’t articulate why ChatGPT doesn’t feel like enough."
        />

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
          variants={staggerContainer(0.1, 0.1)}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6"
        >
          {items.map(({ icon: Icon, title, body, tint, ink }) => (
            <motion.li key={title} variants={childVariant}>
              <Card tone="white">
                <div className="flex items-start gap-5">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{ background: tint, color: ink }}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-ink">
                      {title}
                    </h3>
                    <p className="mt-3 text-[15px] md:text-base leading-relaxed text-mute">
                      {body}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
