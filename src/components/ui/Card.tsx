import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

type Props = HTMLAttributes<HTMLDivElement> & {
  tone?: 'white' | 'beige';
  children: ReactNode;
  interactive?: boolean;
};

const Card = forwardRef<HTMLDivElement, Props>(function Card(
  { tone = 'white', interactive = false, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={clsx(
        'rounded-3xl p-8 md:p-10',
        tone === 'white' ? 'bg-white' : 'bg-bgAlt',
        'shadow-[0_1px_2px_rgba(10,10,10,0.04)]',
        'transition-all duration-500 ease-apple',
        interactive &&
          'hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(10,10,10,0.18)]',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
});

export default Card;
