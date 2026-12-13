import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-40',
  {
    variants: {
      variant: {
        /** Solid accent: the one main action in a view. */
        primary: 'bg-primary text-primary-foreground hover:bg-primary/85',
        ghost: 'border border-border bg-surface text-foreground hover:border-foreground/25 hover:bg-surface-2',
        icon: 'text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground',
      },
      size: {
        sm: 'h-9 px-3.5 text-sm',
        md: 'h-10 px-4 text-sm',
        lg: 'h-11 px-5 text-sm',
        icon: 'size-10',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

type Variants = VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = 'button', ...props }: ComponentProps<'button'> & Variants) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export function ButtonLink({ className, variant, size, ...props }: ComponentProps<'a'> & Variants) {
  return <a className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
