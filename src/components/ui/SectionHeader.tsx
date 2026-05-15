import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import clsx from 'clsx';
import { fadeUp, inViewOnce, reducedVariants } from '../../lib/motion';

type Props = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
}: Props) {
  const reduced = useReducedMotion();
  const variants = reduced ? reducedVariants : fadeUp;

  return (
    <motion.header
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      variants={variants}
      className={clsx(
        'flex flex-col gap-5',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.18em] text-mute">
          <span aria-hidden className="h-px w-6 bg-mute/50" />
          {eyebrow}
        </span>
      )}
      <h2
        className="text-ink font-semibold tracking-tight leading-[1.02]"
        style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-base md:text-lg leading-relaxed text-mute">{subtitle}</p>
      )}
    </motion.header>
  );
}
