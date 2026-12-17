import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

const base = 'w-full rounded-2xl border-2 border-line bg-card px-4 text-[16px] text-fg transition-colors placeholder:text-muted/70 hover:border-purple/50 focus:border-purple focus:outline-none aria-[invalid=true]:border-[#d4183d]';

export function Field({ label, hint, children, className, req }: { label: ReactNode; hint?: ReactNode; children: ReactNode; className?: string; req?: boolean }) {
  return (
    <label className={cn('grid gap-1.5 text-[15px] font-bold', className)}>
      <span>{label}{req && <span aria-hidden className="text-purple dark:text-yellow"> *</span>}</span>
      {children}
      {hint && <span className="text-[13.5px] font-normal text-muted">{hint}</span>}
    </label>
  );
}
export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(({ className, ...p }, r) => (
  <input ref={r} className={cn(base, 'h-12', className)} {...p} />
));
export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(({ className, ...p }, r) => (
  <select ref={r} className={cn(base, 'sel h-12 appearance-none pr-10', className)} {...p} />
));
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...p }, r) => (
  <textarea ref={r} className={cn(base, 'min-h-[84px] py-3', className)} {...p} />
));
Input.displayName = 'Input'; Select.displayName = 'Select'; Textarea.displayName = 'Textarea';
