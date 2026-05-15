import { motion, useReducedMotion } from 'framer-motion';
import Button from './ui/Button';
import { fadeUp, inViewOnce, reducedVariants } from '../lib/motion';

export default function CTASection() {
  const reduced = useReducedMotion();
  const variants = reduced ? reducedVariants : fadeUp;

  return (
    <section id="contact" className="relative px-6 py-40 md:py-48">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
        variants={variants}
        className="mx-auto max-w-4xl text-center"
      >
        <h2
          className="font-semibold tracking-tight text-ink"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', lineHeight: 1.02 }}
        >
          Ready to hire your first AI?
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-base md:text-lg leading-relaxed text-mute">
          Twenty minutes is enough to tell you if we&rsquo;re a fit. If we&rsquo;re not, we&rsquo;ll
          say so.
        </p>
        <div className="mt-12 flex justify-center">
          <Button href="mailto:hello@uproar.no?subject=Booking%20a%20call" size="lg">
            Book a 20-min call
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
