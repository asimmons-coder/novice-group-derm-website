'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import {
  contactMethods,
  patientStatuses,
  providerPreferences,
  timePreferences,
  validateAppointment,
  visitTypes,
  type AppointmentRequest,
  type FieldErrors,
} from '@/lib/appointment';
import { track } from '@/lib/analytics';
import { site } from '@/lib/site';

type FormValues = Record<Exclude<keyof AppointmentRequest, 'requestId'>, string> & { confirm_url: string };

const emptyForm: FormValues = {
  name: '',
  phone: '',
  email: '',
  contactMethod: 'phone',
  patientStatus: '',
  visitType: '',
  provider: 'any',
  time: 'any',
  confirm_url: '',
};

const fieldOrder: Array<keyof FormValues> = [
  'patientStatus',
  'visitType',
  'name',
  'contactMethod',
  'phone',
  'email',
  'provider',
  'time',
];

interface ContactFormProps {
  /** Preview and local builds accept the form without sending anything. */
  isTestMode: boolean;
}

export function ContactForm({ isTestMode }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState('');
  // An unchanged retry keeps its id, so the office gets one email even if the
  // first attempt went through and the reply was lost. An edited request gets a
  // new id, so a corrected phone number is never dropped as a repeat.
  const attempt = useRef({ id: '', contents: '' });
  const returnToForm = useRef(false);
  const inFlight = useRef(false);
  const started = useRef(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues: emptyForm });

  const contactMethod = useWatch({ control, name: 'contactMethod' });

  useEffect(() => {
    if (submitted) {
      confirmation.current?.focus();
    } else if (returnToForm.current) {
      returnToForm.current = false;
      setFocus('patientStatus');
    }
  }, [submitted, setFocus]);

  const showErrors = (fields: FieldErrors) => {
    const failing = fieldOrder.filter((key) => fields[key as keyof AppointmentRequest]);
    failing.forEach((key) => setError(key, { message: fields[key as keyof AppointmentRequest] }));
    if (failing[0]) setFocus(failing[0]);
    else setSendError(`Something went wrong. Please call the office at ${site.phone}.`);
  };

  const onSubmit = async (values: FormValues) => {
    if (inFlight.current) return;
    setSendError('');
    const contents = JSON.stringify(values);
    if (attempt.current.contents !== contents) attempt.current = { id: crypto.randomUUID(), contents };
    const payload = { ...values, requestId: attempt.current.id };
    const checked = validateAppointment(payload);
    if (!checked.ok) {
      showErrors(checked.errors);
      return;
    }

    inFlight.current = true;
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; fields?: FieldErrors }
        | null;
      if (response.ok && result?.ok) {
        attempt.current = { id: '', contents: '' };
        track('appointment_request_success', { placement: 'form' });
        reset(emptyForm);
        setSubmitted(true);
        return;
      }
      track('appointment_request_error', { placement: 'form' });
      if (result?.fields) showErrors(result.fields);
      setSendError(result?.error || `We could not confirm that your request was sent. Please call the office at ${site.phone}.`);
    } catch {
      track('appointment_request_error', { placement: 'form' });
      setSendError(`We could not confirm that your request was sent. Please call the office at ${site.phone}.`);
    } finally {
      inFlight.current = false;
    }
  };

  if (submitted) {
    return (
      <div className="py-6">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-sage-light text-sage-deep mb-6">
          <CheckCircle2 size={28} aria-hidden />
        </div>
        <h3
          ref={confirmation}
          tabIndex={-1}
          className="font-display text-2xl text-charcoal mb-3 focus:outline-none"
        >
          We received your request
        </h3>
        <p className="text-warm-gray leading-relaxed max-w-md">
          You do not have an appointment yet. Our office will contact you during office hours to set a
          date and time. If you need to be seen soon, please call{' '}
          <a href={site.phoneHref} className="font-semibold text-charcoal underline underline-offset-4">
            {site.phone}
          </a>
          .
        </p>
        {isTestMode && (
          <p className="mt-5 text-sm text-charcoal bg-sand-light rounded-xl p-4">
            Test mode: this preview accepted the form and sent nothing.
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            returnToForm.current = true;
            setSubmitted(false);
          }}
          className="mt-8 min-h-11 text-xs uppercase tracking-widest text-sage-deep font-semibold"
        >
          Request another appointment
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      onChange={() => {
        if (started.current) return;
        started.current = true;
        track('appointment_request_start', { placement: 'form' });
      }}
      className="space-y-7"
      noValidate
    >
      {isTestMode && (
        <p className="text-sm text-charcoal bg-sand-light rounded-xl p-4">
          Test mode: this preview does not send requests to the office.
        </p>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="confirm_url">
          Leave this empty
          <input id="confirm_url" type="text" tabIndex={-1} autoComplete="off" {...register('confirm_url')} />
        </label>
      </div>

      <Choices
        legend="Have you been here before?"
        options={patientStatuses}
        error={errors.patientStatus?.message}
        name="patientStatus"
        field={register('patientStatus')}
      />
      <Choices
        legend="Type of visit"
        options={visitTypes}
        error={errors.visitType?.message}
        name="visitType"
        field={register('visitType')}
      />

      <Field id="name" label="Name" error={errors.name?.message}>
        <input
          id="name"
          type="text"
          autoComplete="name"
          maxLength={80}
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          {...register('name')}
          className="form-input"
        />
      </Field>

      <Choices
        legend="Best way to reach you"
        options={contactMethods}
        error={errors.contactMethod?.message}
        name="contactMethod"
        field={register('contactMethod')}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field
          id="phone"
          label={contactMethod === 'phone' ? 'Phone' : 'Phone (optional)'}
          error={errors.phone?.message}
        >
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={40}
            aria-required={contactMethod === 'phone'}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            {...register('phone')}
            className="form-input"
          />
        </Field>
        <Field
          id="email"
          label={contactMethod === 'email' ? 'Email' : 'Email (optional)'}
          error={errors.email?.message}
        >
          <input
            id="email"
            type="email"
            autoComplete="email"
            maxLength={200}
            aria-required={contactMethod === 'email'}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
            className="form-input"
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field id="provider" label="Provider" error={errors.provider?.message}>
          <select id="provider" {...register('provider')} className="form-input">
            {Object.entries(providerPreferences).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="time" label="Time of day" error={errors.time?.message}>
          <select id="time" {...register('time')} className="form-input">
            {Object.entries(timePreferences).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <p className="text-sm text-warm-gray leading-relaxed">
        This form does not ask about your symptoms. For medical questions, call{' '}
        <a href={site.phoneHref} className="font-semibold text-charcoal underline underline-offset-4">
          {site.phone}
        </a>
        . See our{' '}
        <a href="/privacy" className="font-semibold text-charcoal underline underline-offset-4">
          privacy policy
        </a>{' '}
        for how requests are handled.
      </p>

      <div role="alert">
        {sendError && <p className="text-sm font-medium text-blush-deep">{sendError}</p>}
      </div>

      <Button type="submit" variant="primary" size="lg" withArrow disabled={isSubmitting}>
        {isSubmitting ? 'Sending' : 'Send Request'}
      </Button>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[11px] uppercase tracking-[0.15em] font-semibold text-warm-gray mb-2"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-blush-deep">
          {error}
        </p>
      )}
    </div>
  );
}

interface ChoicesProps {
  legend: string;
  name: string;
  options: Record<string, string>;
  error?: string;
  field: ReturnType<ReturnType<typeof useForm<FormValues>>['register']>;
}

function Choices({ legend, name, options, error, field }: ChoicesProps) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-[11px] uppercase tracking-[0.15em] font-semibold text-warm-gray mb-3">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2.5">
        {Object.entries(options).map(([value, label]) => (
          <label
            key={value}
            className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-sand bg-cream px-5 py-2.5 text-sm text-charcoal transition-colors hover:border-sage-deep has-checked:border-sage-deep has-checked:bg-sage-light has-checked:font-semibold has-focus-visible:ring-2 has-focus-visible:ring-sage-deep has-focus-visible:ring-offset-2"
          >
            <input type="radio" value={value} className="sr-only" {...field} />
            {label}
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-blush-deep">
          {error}
        </p>
      )}
    </fieldset>
  );
}
