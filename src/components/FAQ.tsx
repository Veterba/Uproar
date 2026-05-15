import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import SectionHeader from './ui/SectionHeader';
import { EASE_APPLE, fadeUp, inViewOnce, reducedVariants, staggerContainer } from '../lib/motion';

const items = [
  {
    q: 'How is this different from RAG?',
    a: 'RAG is a cheat sheet handed to a stranger — the model reads a snippet of your data at runtime and tries to sound like you. We fine-tune the model itself, so your voice and terminology are part of how it thinks, not a footnote it consults. We do offer a RAG layer on top for facts that change daily (prices, current projects).',
  },
  {
    q: 'Will my data be used to train other clients’ AIs?',
    a: 'No. Each client has an isolated model trained only on their data. No shared training pool, no cross-pollination, ever.',
  },
  {
    q: 'What happens if I cancel?',
    a: 'You take the model weights and your training data with you. No lock-in clauses. We’d rather earn the next month than trap you in this one.',
  },
  {
    q: 'Why not just use ChatGPT Enterprise?',
    a: 'ChatGPT Enterprise is a great general model with a privacy promise on top. It still doesn’t know your company unless you tell it every time. We invert that: the model already knows, so the prompt can be a sentence.',
  },
  {
    q: 'How long until the AI sounds like us?',
    a: 'Usable in three to four weeks. Refined over the following months as more company data flows in and we tune against real usage.',
  },
  {
    q: 'Isn’t this overkill for our size?',
    a: 'For a 5-person team — yes. Use ChatGPT with a thoughtful system prompt and save your money. For a 20–200 person team that produces communication daily, the math starts to work in our favour fast.',
  },
];

function Row({
  q,
  a,
  open,
  onToggle,
  variants,
  reduced,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
  variants: typeof fadeUp;
  reduced: boolean;
}) {
  return (
    <motion.li
      variants={variants}
      className={clsx(
        'rounded-2xl transition-colors duration-500 ease-apple',
        open ? 'bg-bgAlt' : 'bg-transparent',
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={clsx(
          'flex w-full items-center justify-between gap-6 px-6 py-7 md:px-8 md:py-8 text-left',
          'rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30',
        )}
      >
        <span className="text-[17px] md:text-xl font-medium tracking-tight text-ink">
          {q}
        </span>
        <span
          className={clsx(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
            'bg-white text-ink/80 ring-1 ring-black/[0.04]',
            'transition-transform duration-500 ease-apple',
            open && 'rotate-180',
          )}
          aria-hidden
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.5, ease: EASE_APPLE }}
            className="overflow-hidden"
          >
            <p className="px-6 md:px-8 pb-7 md:pb-8 max-w-3xl text-[15px] md:text-base leading-relaxed text-ink/75">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export default function FAQ() {
  const reduced = useReducedMotion();
  const variants = reduced ? reducedVariants : fadeUp;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative px-6 py-32 md:py-48">
      <div className="mx-auto max-w-4xl">
        <SectionHeader eyebrow="FAQ" title="Questions we get asked." />

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
          variants={staggerContainer(0.06, 0.1)}
          className="mt-14 flex flex-col gap-1"
        >
          {items.map((item, i) => (
            <Row
              key={item.q}
              q={item.q}
              a={item.a}
              open={openIndex === i}
              onToggle={() => setOpenIndex((o) => (o === i ? null : i))}
              variants={variants}
              reduced={!!reduced}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
