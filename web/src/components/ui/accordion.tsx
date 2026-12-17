import * as A from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <A.Root type="single" collapsible className="divide-y-2 divide-current/15 border-y-2 border-current/15">
      {items.map(([q, a], i) => (
        <A.Item key={i} value={String(i)}>
          <A.Header>
            <A.Trigger className="group flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-bold">
              {q}
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-yellow text-plum transition-transform duration-300 group-data-[state=open]:rotate-45">
                <Plus className="size-5" />
              </span>
            </A.Trigger>
          </A.Header>
          <A.Content className="overflow-hidden data-[state=open]:animate-[acc-down_.25s_ease-out] data-[state=closed]:animate-[acc-up_.2s_ease-in]">
            <p className="max-w-[62ch] pb-5 opacity-85">{a}</p>
          </A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
