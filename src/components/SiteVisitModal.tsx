'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ContactCtas } from './ContactCtas';
import { LeadForm } from './LeadForm';
import { dismissLeadToasts } from './LeadToast';

interface SiteVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SiteVisitModal({ isOpen, onClose }: SiteVisitModalProps) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
      dismissLeadToasts();
    }
  }, [isOpen]);

  const handleClose = () => {
    dismissLeadToasts();
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-xs sm:p-6"
      onClick={handleClose}
    >
      <div
        className="relative flex max-h-[min(92dvh,680px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquire-title"
      >
        <div className="flex items-start justify-between gap-3 border-b border-neutral-200 bg-white px-4 py-3 text-neutral-900 sm:items-center sm:px-5">
          <div className="min-w-0">
            <div className="text-[10px] font-mono font-semibold uppercase tracking-widest text-neutral-500">
              Private Client Desk · Direct Advisory
            </div>
            <h3 id="enquire-title" className="mt-0.5 font-['Cormorant_Garamond',serif] text-xl font-normal text-neutral-900">
              Enquire
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="shrink-0 cursor-pointer rounded-sm bg-neutral-100 p-1.5 text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-neutral-900"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3 sm:px-5">
          <LeadForm compact onSuccess={() => setSubmitted(true)} />
          {submitted && (
            <div className="mt-4">
              <ContactCtas size="sm" className="[&>a]:flex-1" />
            </div>
          )}
        </div>

        {!submitted && (
          <div className="border-t border-neutral-200 bg-white px-4 py-3 sm:px-5">
            <ContactCtas size="sm" className="[&>a]:flex-1" />
          </div>
        )}
      </div>
    </div>
  );
}
