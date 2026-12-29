'use client';

import { FunnelX, X, BookCheck } from 'lucide-react';
import { toast } from 'sonner';
import type { LeadFieldErrors } from '../lib/leads';

const TOAST_DURATION = 4000;

type LeadToastProps = {
  id: string | number;
  tone: 'error' | 'success';
  title: string;
  messages: string[];
};

function LeadToastCard({ id, tone, title, messages }: LeadToastProps) {
  const isError = tone === 'error';

  return (
    <div
      className={`pointer-events-auto w-[min(92vw,380px)] overflow-hidden rounded-xl border bg-white shadow-[0_18px_40px_rgba(15,23,42,0.16)] ${
        isError ? 'border-neutral-200' : 'border-emerald-100'
      }`}
    >
      <div className={`h-1 ${isError ? 'bg-rose-500' : 'bg-brand'}`} />
      <div className="flex items-start gap-3 px-3.5 py-3">
        <div
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
            isError ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-brand'
          }`}
        >
          {isError ? <FunnelX className="h-4 w-4" /> : <BookCheck className="h-4 w-4" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
            {isError ? 'Please check' : 'Enquiry sent'}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-neutral-950">{title}</p>
          {messages.length > 0 && (
            <ul className="mt-1.5 space-y-0.5">
              {messages.map((message) => (
                <li key={message} className="text-[13px] leading-snug text-neutral-600">
                  {message}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button
          type="button"
          onClick={() => toast.dismiss(id)}
          className="rounded-md p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
          aria-label="Close message"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="h-0.5 bg-neutral-100">
        <div
          className={`h-full origin-left ${isError ? 'bg-rose-400' : 'bg-brand'}`}
          style={{ animation: `lead-toast-progress ${TOAST_DURATION}ms linear forwards` }}
        />
      </div>
    </div>
  );
}

export function showLeadErrors(errors: LeadFieldErrors) {
  const messages = [errors.name, errors.phone, errors.place, errors.budget].filter(Boolean) as string[];
  if (messages.length === 0) return;

  toast.dismiss();
  toast.custom(
    (id) => (
      <LeadToastCard
        id={id}
        tone="error"
        title={messages.length === 1 ? 'One detail needs attention' : `${messages.length} details need attention`}
        messages={messages}
      />
    ),
    { duration: TOAST_DURATION }
  );
}

export function showLeadError(message: string) {
  toast.dismiss();
  toast.custom(
    (id) => <LeadToastCard id={id} tone="error" title="Could not send enquiry" messages={[message]} />,
    { duration: TOAST_DURATION }
  );
}

export function showLeadSuccess() {
  toast.dismiss();
  toast.custom(
    (id) => (
      <LeadToastCard
        id={id}
        tone="success"
        title="Enquiry received"
        messages={['Our team will contact you shortly.']}
      />
    ),
    { duration: TOAST_DURATION }
  );
}

export function dismissLeadToasts() {
  toast.dismiss();
}
