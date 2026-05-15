import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';

type Variant = 'primary' | 'secondary';
type Size = 'md' | 'lg';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

const sizeMap: Record<Size, string> = {
  md: 'px-6 py-3 text-[15px]',
  lg: 'px-8 py-4 text-base',
};

const Button = forwardRef<HTMLAnchorElement, Props>(function Button(
  { variant = 'primary', size = 'md', className, children, ...rest },
  ref,
) {
  if (variant === 'secondary') {
    return (
      <a
        ref={ref}
        className={clsx(
          'group inline-flex items-center gap-1.5 font-medium text-ink',
          'transition-colors duration-300 ease-apple',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
          'rounded-full',
          className,
        )}
        {...rest}
      >
        <span className="relative after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-px after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 after:ease-apple group-hover:after:scale-x-100">
          {children}
        </span>
        <ArrowRight
          aria-hidden
          className="h-4 w-4 transition-transform duration-300 ease-apple group-hover:translate-x-0.5"
        />
      </a>
    );
  }

  return (
    <a
      ref={ref}
      className={clsx(
        'inline-flex items-center justify-center rounded-full bg-ink text-white font-medium',
        'shadow-[0_1px_2px_rgba(0,0,0,0.08)]',
        'transition-all duration-300 ease-apple',
        'hover:scale-[1.02] hover:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]',
        'active:scale-[0.99]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
        'cursor-pointer select-none',
        sizeMap[size],
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  );
});

export default Button;
