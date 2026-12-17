import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { eur } from '@/lib/content';
import { useCart } from '@/store/cart';

export function Toast() {
  const { toastMsg, toastId } = useCart();
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!toastId) return;
    setOn(true);
    const t = setTimeout(() => setOn(false), 2000);
    return () => clearTimeout(t);
  }, [toastId]);
  return (
    <div id="toast" role="status" aria-live="polite" className="pointer-events-none fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 lg:bottom-8">
      {on && <p key={toastId} className="animate-[toast-in_.25s_ease-out] rounded-full bg-plum px-5 py-3 font-semibold text-white shadow-xl ring-2 ring-yellow">{toastMsg}</p>}
    </div>
  );
}

export function MobileBar() {
  const { count, subtotal, setOpen } = useCart();
  if (!count) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 p-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:hidden">
      <button type="button" id="mbar" onClick={() => setOpen(true)} className="flex h-14 w-full items-center justify-between rounded-full bg-yellow pl-6 pr-2 font-bold text-plum shadow-[0_10px_30px_rgba(20,3,28,.35)]">
        <span className="flex items-center gap-2"><ShoppingBag className="size-5" />{count} item{count === 1 ? '' : 's'} · {eur(subtotal)}</span>
        <span className="rounded-full bg-plum px-5 py-2.5 text-white">View order</span>
      </button>
    </div>
  );
}
