'use client';

import { FormEvent, KeyboardEvent, ReactNode, useState } from 'react';
import { CheckCircle2, MapPin, Phone, User, WalletCards } from 'lucide-react';
import { ContactCtas } from './ContactCtas';
import { showLeadError, showLeadErrors, showLeadSuccess } from './LeadToast';
import {
  LeadField,
  LeadFieldErrors,
  isAllowedLeadChar,
  sanitizeBudgetInput,
  sanitizeNameInput,
  sanitizePhoneInput,
  sanitizePlaceInput,
  validateLeadFields,
} from '../lib/leads';

type LeadFormProps = {
  compact?: boolean;
  onSuccess?: () => void;
};

const SANITIZERS: Record<LeadField, (value: string) => string> = {
  name: sanitizeNameInput,
  phone: sanitizePhoneInput,
  place: sanitizePlaceInput,
  budget: sanitizeBudgetInput,
};

export function LeadForm({ compact = false, onSuccess }: LeadFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [place, setPlace] = useState('');
  const [budget, setBudget] = useState('');
  const [fieldErrors, setFieldErrors] = useState<LeadFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const values = { name, phone, place, budget };

  const updateField = (field: LeadField, value: string) => {
    const nextValue = SANITIZERS[field](value);
    if (field === 'name') setName(nextValue);
    if (field === 'phone') setPhone(nextValue);
    if (field === 'place') setPlace(nextValue);
    if (field === 'budget') setBudget(nextValue);
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const nextErrors = validateLeadFields(values);
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      showLeadErrors(nextErrors);
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
          showLeadErrors(data.fieldErrors);
        } else {
          showLeadError(data.error || 'Could not send your enquiry.');
        }
        return;
      }

      setSubmitted(true);
      showLeadSuccess();
      onSuccess?.();
    } catch {
      showLeadError('Could not send your enquiry. Please WhatsApp or call us.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className={`text-center ${compact ? 'space-y-3 py-2' : 'space-y-4 py-4'}`}>
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 text-neutral-900">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-medium text-neutral-950">
            Enquiry received
          </h3>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-neutral-600">
            Thank you, {name}. Our team will contact you shortly. You can also WhatsApp or call us now.
          </p>
        </div>
        {!compact && <ContactCtas className="justify-center" size="sm" stacked />}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`${compact ? 'space-y-2.5' : 'space-y-4'} text-xs`} noValidate>
      <Field
        compact={compact}
        field="name"
        label="Name *"
        icon={<User className="h-4 w-4 text-slate-400" />}
        value={name}
        onChange={(value) => updateField('name', value)}
        placeholder="Enter your name"
        autoComplete="name"
        maxLength={50}
        invalid={Boolean(fieldErrors.name)}
        required
      />
      <Field
        compact={compact}
        field="phone"
        label="Phone *"
        icon={<Phone className="h-4 w-4 text-slate-400" />}
        value={phone}
        onChange={(value) => updateField('phone', value)}
        placeholder="Enter your phone number"
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        maxLength={10}
        invalid={Boolean(fieldErrors.phone)}
        required
      />
      <Field
        compact={compact}
        field="place"
        label="Place *"
        icon={<MapPin className="h-4 w-4 text-slate-400" />}
        value={place}
        onChange={(value) => updateField('place', value)}
        placeholder="Area or city"
        autoComplete="address-level2"
        maxLength={80}
        invalid={Boolean(fieldErrors.place)}
        required
      />
      <Field
        compact={compact}
        field="budget"
        label="Budget (optional)"
        icon={<WalletCards className="h-4 w-4 text-slate-400" />}
        value={budget}
        onChange={(value) => updateField('budget', value)}
        placeholder="Example: ₹80 lakh - ₹1.2 Cr"
        maxLength={40}
        invalid={Boolean(fieldErrors.budget)}
      />

      <button
        type="submit"
        disabled={submitting}
        className={`w-full cursor-pointer rounded-md bg-neutral-950 px-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-neutral-800 disabled:cursor-wait disabled:opacity-70 ${
          compact ? 'py-2.5' : 'py-3'
        }`}
      >
        {submitting ? 'Sending...' : 'Submit Enquiry'}
      </button>

      {!compact && (
        <p className="text-center text-[11px] text-neutral-500">
          Prefer to talk now? Use WhatsApp or call.
        </p>
      )}
    </form>
  );
}

function Field({
  field,
  label,
  icon,
  value,
  onChange,
  placeholder,
  type = 'text',
  inputMode,
  autoComplete,
  maxLength,
  invalid = false,
  required = false,
  compact = false,
}: {
  field: LeadField;
  label: string;
  icon: ReactNode;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
  inputMode?: 'text' | 'tel' | 'numeric';
  autoComplete?: string;
  maxLength?: number;
  invalid?: boolean;
  required?: boolean;
  compact?: boolean;
}) {
  const blockInvalidKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (!isAllowedLeadChar(field, event.key)) {
      event.preventDefault();
    }
  };

  return (
    <div>
      <label className={`block font-bold uppercase tracking-wider text-slate-700 ${compact ? 'mb-0.5 text-[10px]' : 'mb-1'}`}>
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2">{icon}</span>
        <input
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete}
          required={required}
          maxLength={maxLength}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={blockInvalidKey}
          onPaste={(event) => {
            event.preventDefault();
            const pasted = event.clipboardData.getData('text');
            const input = event.currentTarget;
            const start = input.selectionStart ?? value.length;
            const end = input.selectionEnd ?? value.length;
            onChange(`${value.slice(0, start)}${pasted}${value.slice(end)}`);
          }}
          aria-invalid={invalid}
          className={`w-full rounded-lg border bg-slate-50 pl-9 pr-3 text-base text-slate-800 focus:outline-none focus:ring-2 ${
            compact ? 'py-2' : 'py-2.5'
          } ${invalid ? 'border-rose-300 focus:ring-rose-400' : 'border-slate-200 focus:ring-emerald-500'}`}
        />
      </div>
    </div>
  );
}
