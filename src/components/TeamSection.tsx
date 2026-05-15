import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import Card from './ui/Card';
import { fadeUp, inViewOnce, reducedVariants, staggerContainer } from '../lib/motion';

// TODO: replace these placeholder avatars with real illustrations.
const team = [
  {
    initial: 'A',
    name: 'Anna',
    role: 'External communication',
    bg: '#EDE6D8',
    description:
      'Writes the emails, social posts, press releases, and newsletters that go out under your name. Trained on how you actually sound, not how a model thinks you should.',
    tasks: ['Customer emails', 'Press releases', 'Newsletters'],
  },
  {
    initial: 'E',
    name: 'Erik',
    role: 'Internal documentation',
    bg: '#E2E6E4',
    description:
      'Keeps meeting notes, procedures, wikis, and training materials current. The institutional memory that doesn’t leave when an employee does.',
    tasks: ['Meeting notes', 'Procedures', 'Onboarding'],
  },
  {
    initial: 'M',
    name: 'Magnus',
    role: 'Visual sketches and concepts',
    bg: '#E8E0D2',
    description:
      'Trained on the company’s brand book and past visual work. Drafts the first versions of layouts, mockups, and concepts that already look like yours.',
    tasks: ['Brand drafts', 'Concept boards', 'Mockups'],
  },
  {
    initial: 'L',
    name: 'Lise',
    role: 'Cross-department translator',
    bg: '#E6E2DA',
    description:
      'Sits in Slack or Teams and translates between technical, marketing, and business teams in real time. Speaks every dialect of your company.',
    tasks: ['Slack / Teams', 'Real-time triage', 'Briefs'],
  },
];

function Avatar({ initial, bg }: { initial: string; bg: string }) {
  return (
    <div
      className="relative aspect-[5/3] w-full overflow-hidden rounded-2xl ring-1 ring-black/[0.04] transition-transform duration-500 ease-apple group-hover:scale-[1.02]"
      style={{ background: bg }}
    >
      <span className="absolute inset-0 flex items-center justify-center text-6xl md:text-7xl font-semibold tracking-tight text-ink/80">
        {initial}
      </span>
    </div>
  );
}

export default function TeamSection() {
  const reduced = useReducedMotion();
  const childVariant = reduced ? reducedVariants : fadeUp;

  return (
    <section id="team" className="relative px-6 py-32 md:py-48">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Product"
          title="Meet your AI team."
          subtitle="Not features. Employees. Each one trained on a different part of your company."
        />

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
          variants={staggerContainer(0.1, 0.1)}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6"
        >
          {team.map((m) => (
            <motion.li key={m.name} variants={childVariant} className="group">
              <Card tone="white" interactive className="h-full !p-6 md:!p-7 flex flex-col">
                <Avatar initial={m.initial} bg={m.bg} />
                <div className="mt-6 flex-1">
                  <h3 className="text-2xl font-semibold tracking-tight text-ink">{m.name}</h3>
                  <p className="mt-1 text-[13px] uppercase tracking-[0.14em] text-mute">
                    {m.role}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink/75">
                    {m.description}
                  </p>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {m.tasks.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-bgAlt px-3 py-1 text-[12px] text-ink/70"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
