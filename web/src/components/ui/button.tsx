import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition-[transform,background-color,box-shadow,color] duration-200 active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.1em] [&_svg]:shrink-0 cursor-pointer select-none',
  {
    variants: {
      variant: {
        yellow: 'bg-yellow text-plum shadow-[0_4px_0_#c9a400] hover:-translate-y-0.5 hover:shadow-[0_6px_0_#c9a400] active:translate-y-0.5 active:shadow-[0_1px_0_#c9a400]',
        purple: 'bg-purple text-white shadow-[0_4px_0_#5a0fa3] hover:-translate-y-0.5 hover:shadow-[0_6px_0_#5a0fa3] active:translate-y-0.5 active:shadow-[0_1px_0_#5a0fa3]',
        wa: 'bg-wa text-[#073b1c] shadow-[0_4px_0_#179848] hover:-translate-y-0.5',
        ghost: 'border-2 border-current bg-transparent hover:bg-current/10',
        soft: 'bg-lilac text-plum hover:bg-[#eadcf7] dark:bg-white/10 dark:text-white dark:hover:bg-white/15',
        link: 'rounded-none px-0 underline decoration-2 underline-offset-4 hover:decoration-yellow'
      },
      size: { sm: 'h-10 px-4 text-[15px]', md: 'h-12 px-6 text-base', lg: 'h-14 px-8 text-lg', icon: 'size-11' }
    },
    defaultVariants: { variant: 'purple', size: 'md' }
  }
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild, type, ...p }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp ref={ref} type={asChild ? undefined : (type ?? 'button')} className={cn(buttonVariants({ variant, size }), className)} {...p} />;
});
Button.displayName = 'Button';
