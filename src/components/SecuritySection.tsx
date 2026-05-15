import { motion, useReducedMotion } from 'framer-motion';
import { Shield, Lock, MapPin, FileCheck } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';
import { fadeUp, inViewOnce, reducedVariants, staggerContainer } from '../lib/motion';

const shields = [
  {
    icon: Shield,
    label: 'GDPR-native',
    body: 'No US cloud roundtrips. Schrems II–safe by design.',
  },
  {
    icon: Lock,
    label: 'Per-client isolation',
    body: 'Your data is never used to train another client’s model. Ever.',
  },
  {
    icon: MapPin,
    label: 'Norway-resident infrastructure',
    body: 'Training and inference on our own GPUs, in Norway.',
  },
  {
    icon: FileCheck,
    label: 'Exit guarantee',
    body: 'Cancel and you walk out with the model weights and your data.',
  },
];

export default function SecuritySection() {
  const reduced = useReducedMotion();
  const variants = reduced ? reducedVariants : fadeUp;

  return (
    <section id="security" className="relative bg-bgAlt px-6 py-32 md:py-48">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          <SectionHeader
            eyebrow="Sovereignty"
            title={
              <>
                Your data never leaves<br />Norway.
              </>
            }
            subtitle="Built for legal firms, financial services, healthcare, and government contractors — anyone who can’t send sensitive data to a US cloud."
          />

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={inViewOnce}
            variants={variants}
          >
            <p className="text-[15px] md:text-base leading-relaxed text-ink/80">
              All training and inference happen on Uproar’s own infrastructure in Norway.
              Each client gets a model trained only on their data. If you ever cancel,
              you take the weights and the dataset with you — no lock-in.
            </p>

            <motion.ul
              initial="hidden"
              whileInView="show"
              viewport={inViewOnce}
              variants={staggerContainer(0.08, 0.1)}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {shields.map(({ icon: Icon, label, body }) => (
                <motion.li
                  key={label}
                  variants={variants}
                  className="rounded-2xl bg-white p-5 ring-1 ring-black/[0.04]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-bgAlt text-ink/80">
                    <Icon className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  <p className="mt-4 text-[14px] font-medium text-ink">{label}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-mute">{body}</p>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
