import { MessageCircle, Phone } from 'lucide-react';
import { telUrl, whatsappUrl } from '../lib/contact';

export function StickyContact() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-3 py-3 text-xs font-bold uppercase tracking-wider text-white"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={telUrl()}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-neutral-900 px-3 py-3 text-xs font-bold uppercase tracking-wider text-white"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-2 md:flex">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform hover:scale-105"
          aria-label="WhatsApp TERVOONE"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href={telUrl()}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-900 text-white shadow-lg transition-transform hover:scale-105"
          aria-label="Call TERVOONE"
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>
    </>
  );
}
