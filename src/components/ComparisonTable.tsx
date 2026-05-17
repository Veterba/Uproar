import { motion, useReducedMotion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import type { ReactNode } from 'react';
import SectionHeader from './ui/SectionHeader';
import { fadeUp, inViewOnce, reducedVariants } from '../lib/motion';

type Cell = ReactNode;

type Row = {
  property: string;
  chatgpt: Cell;
  rag: Cell;
  uproar: Cell;
};

const yes = <Check className="h-5 w-5 text-accent-cool" aria-label="Yes" />;
const no = <X className="h-5 w-5 text-mute/60" aria-label="No" />;

const rows: Row[] = [
  {
    property: 'Sounds like your company',
    chatgpt: no,
    rag: <span className="text-mute text-[13px]">Sort of</span>,
    uproar: yes,
  },
  {
    property: 'Data stays in EU',
    chatgpt: no,
    rag: <span className="text-mute text-[13px]">Depends on host</span>,
    uproar: yes,
  },
  {
    property: 'Setup speed',
    // honest loss
    chatgpt: <span className="text-ink/90 text-[13px]">Minutes</span>,
    rag: <span className="text-mute text-[13px]">Days</span>,
    uproar: <span className="text-mute text-[13px]">3–4 weeks</span>,
  },
  {
    property: 'Requires prompt engineering',
    chatgpt: <span className="text-mute text-[13px]">Daily</span>,
    rag: <span className="text-mute text-[13px]">Often</span>,
    uproar: no,
  },
  {
    property: 'Per-client model isolation',
    chatgpt: no,
    rag: <span className="text-mute text-[13px]">Sometimes</span>,
    uproar: yes,
  },
  {
    property: 'Cost vs hiring',
    chatgpt: <span className="text-mute text-[13px]">Cheap</span>,
    rag: <span className="text-mute text-[13px]">Mid</span>,
    uproar: <span className="text-ink/90 text-[13px]">~10–20% of a hire</span>,
  },
];

export default function ComparisonTable() {
  const reduced = useReducedMotion();
  const variants = reduced ? reducedVariants : fadeUp;

  return (
    <section id="compare" className="relative px-6 py-32 md:py-48">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Comparison"
          title="How we compare."
          subtitle="An honest table, including the one row where we lose."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
          variants={variants}
          className="mt-16 overflow-x-auto"
        >
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="text-[12px] uppercase tracking-[0.16em] text-mute">
                <th className="py-5 pr-6 font-medium w-[34%]">Property</th>
                <th className="py-5 px-4 font-medium">ChatGPT / Claude</th>
                <th className="py-5 px-4 font-medium">RAG solutions</th>
                <th className="py-5 pl-4 pr-6 font-medium">
                  <span className="inline-flex items-center gap-2 text-ink">
                    Uproar
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-warm" />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.property} className="border-b border-rule last:border-0">
                  <td className="py-5 pr-6 text-[15px] text-ink/85">{r.property}</td>
                  <td className="py-5 px-4 align-middle">{r.chatgpt}</td>
                  <td className="py-5 px-4 align-middle">{r.rag}</td>
                  <td className="py-5 pl-4 pr-6 align-middle bg-bgAlt/60">{r.uproar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <p className="mt-6 text-[13px] text-mute">
          Setup speed is the one row where ChatGPT wins. We won&rsquo;t pretend otherwise.
        </p>
      </div>
    </section>
  );
}
