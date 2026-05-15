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

const items = [
  {
    icon: Receipt,
    title: 'The prompt tax',
    body:
      'Employees waste time re-explaining their business to the AI in every conversation. Same context, retyped a hundred times a week.',
  },
  {
    icon: MessageSquareOff,
    title: 'Voice collapse',
    body:
      'AI-generated content sounds the same across all companies — the “delve / tapestry / in today’s fast-paced world” problem.',
  },
  {
    icon: Shuffle,
    title: 'Inconsistency',
    body:
      'Every employee prompts differently, so output varies wildly. The brand voice depends on who happened to type that day.',
  },
  {
    icon: ShieldAlert,
    title: 'Trust gap',
    body:
      'Companies fear sending sensitive data to OpenAI or Anthropic, so they withhold the most valuable context — and the AI gets less useful.',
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
          {items.map(({ icon: Icon, title, body }) => (
            <motion.li key={title} variants={childVariant}>
              <Card tone="white">
                <div className="flex items-start gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bgAlt text-ink/80">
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
