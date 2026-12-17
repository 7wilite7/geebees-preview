import * as D from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Sheet({ open, onOpenChange, title, description, children, footer, className }: {
  open: boolean; onOpenChange: (v: boolean) => void; title: ReactNode; description?: ReactNode;
  children: ReactNode; footer?: ReactNode; className?: string;
}) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-50 bg-night/60 backdrop-blur-[2px] data-[state=open]:animate-[fade-in_.2s] data-[state=closed]:animate-[fade-out_.15s]" />
        <D.Content
          data-lenis-prevent
          className={cn(
            'fixed inset-y-0 right-0 z-50 flex w-full max-w-[460px] flex-col bg-bg text-fg shadow-2xl outline-none',
            'data-[state=open]:animate-[sheet-in_.32s_cubic-bezier(.2,.9,.25,1)] data-[state=closed]:animate-[sheet-out_.2s_ease-in]',
            className
          )}
        >
          <div className="flex items-start justify-between gap-4 bg-plum px-6 pb-5 pt-6 text-white">
            <div>
              <D.Title className="poster text-[34px]">{title}</D.Title>
              {description ? <D.Description className="mt-1 text-[15px] text-white/80">{description}</D.Description> : <D.Description className="sr-only">Your order</D.Description>}
            </div>
            <D.Close className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20" aria-label="Close">
              <X />
            </D.Close>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5">{children}</div>
          {footer && <div className="grid gap-2 border-t border-line bg-card px-6 py-4">{footer}</div>}
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
