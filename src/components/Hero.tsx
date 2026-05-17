import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Button from './ui/Button';
import { EASE_APPLE } from '../lib/motion';

// TODO: replace these placeholder avatars with real illustrations of Anna, Erik, Magnus, Lise.
const employees = [
  { letter: 'A', name: 'Anna', bg: '#EDE6D8' },
  { letter: 'E', name: 'Erik', bg: '#E2E6E4' },
  { letter: 'M', name: 'Magnus', bg: '#E8E0D2' },
  { letter: 'L', name: 'Lise', bg: '#E6E2DA' },
];

export default function Hero() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % employees.length);
    }, 2500);
    return () => clearInterval(id);
  }, []);

  const current = employees[index];

  return (
    <section
      id="top"
      className="relative isolate min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-16"
    >
      {/* rotating "AI employee" tile */}
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE_APPLE }}
        className="mb-10"
      >
        <div className="relative h-24 w-24 overflow-hidden rounded-2xl ring-1 ring-black/[0.05] shadow-[0_18px_40px_-18px_rgba(10,10,10,0.25)]">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={current.name}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.7, ease: EASE_APPLE }}
              style={{ background: current.bg }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="text-3xl font-semibold tracking-tight text-ink/85">
                {current.letter}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.h1
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 30 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE_APPLE, delay: 0.05 }}
        className="max-w-5xl text-center font-semibold tracking-tight text-ink"
        style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)', lineHeight: 0.95 }}
      >
        An AI that learns from you.
        <br />
        <span className="text-mute">Not the other way around.</span>
      </motion.h1>

      <motion.p
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE_APPLE, delay: 0.15 }}
        className="mt-8 max-w-2xl text-center text-base md:text-lg leading-relaxed text-mute"
      >
        Custom-trained AI assistants for European businesses. Built in Norway. Sounds like you.
      </motion.p>

      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE_APPLE, delay: 0.25 }}
        className="mt-10 flex flex-col sm:flex-row items-center gap-4"
      >
        <Button href="#contact" size="md">
          Book a call
        </Button>
        <Button href="#how-it-works" variant="secondary">
          How it works
        </Button>
      </motion.div>

      <motion.p
        initial={reduced ? { opacity: 0 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE_APPLE, delay: 0.45 }}
        className="mt-14 text-[12px] uppercase tracking-[0.18em] text-mute/70"
      >
        Trusted by communication teams across Europe
      </motion.p>

      {/* TODO: replace with real client logos once we have them */}
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE_APPLE, delay: 0.6 }}
        className="mt-6 flex flex-wrap justify-center items-center gap-x-10 gap-y-4 px-4"
        aria-label="Customer placeholders"
      >
        {['Nordlys', 'Fjord & Co.', 'Bergen Studio', 'Aurora', 'Halden Forlag', 'Vega Labs'].map(
          (name) => (
            <span
              key={name}
              className="text-mute/40 text-sm font-medium tracking-wide select-none"
              style={{ fontFeatureSettings: '"ss01"' }}
            >
              {name}
            </span>
          ),
        )}
      </motion.div>

      {/* scroll indicator */}
      <motion.a
        href="#problem"
        aria-label="Scroll to next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-mute/60 hover:text-ink/70 transition-colors"
      >
        <motion.span
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2.4, ease: 'easeInOut', repeat: Infinity }}
          className="block"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
