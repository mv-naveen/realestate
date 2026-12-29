import { MessageCircle, Phone } from 'lucide-react';
import { telUrl, whatsappUrl } from '../lib/contact';

type ContactCtasProps = {
  className?: string;
  size?: 'sm' | 'md';
  message?: string;
  stacked?: boolean;
};

export function ContactCtas({ className = '', size = 'md', message, stacked = false }: ContactCtasProps) {
  const padding = size === 'sm' ? 'px-3.5 py-2.5 text-[11px]' : 'px-5 py-3 text-xs';
  const width = stacked ? 'w-full md:w-auto' : '';

  return (
    <div className={`flex ${stacked ? 'w-full flex-col md:flex-row' : 'flex-wrap'} items-stretch md:items-center gap-2.5 ${className}`}>
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-md bg-brand font-bold uppercase tracking-wider text-white transition-colors hover:bg-emerald-800 ${padding} ${width}`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        WhatsApp
      </a>
      <a
        href={telUrl()}
        className={`inline-flex items-center justify-center gap-2 rounded-md border border-neutral-300 bg-white font-bold uppercase tracking-wider text-neutral-900 transition-colors hover:bg-neutral-100 ${padding} ${width}`}
      >
        <Phone className="h-4 w-4 shrink-0" />
        Call
      </a>
    </div>
  );
}
