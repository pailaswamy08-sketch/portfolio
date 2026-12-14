import {
  AlertCircle,
  Check,
  Copy,
  Info,
  Mail,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PORTFOLIO_DATA, type PlaceholderLink } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { SmartLink } from './SmartLink';

interface ContactProps {
  onPlaceholderClick: (link: PlaceholderLink) => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'not_configured'; message: string }
  | { status: 'sent'; message: string }
  | { status: 'error'; message: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const FIELD_ORDER: (keyof FormValues)[] = [
  'name',
  'email',
  'subject',
  'message',
];

const FIELD_IDS: Record<keyof FormValues, string> = {
  name: 'contact-name',
  email: 'contact-email',
  subject: 'contact-subject',
  message: 'contact-message',
};

function validateField(
  field: keyof FormValues,
  value: string
): string | undefined {
  const trimmed = value.trim();
  switch (field) {
    case 'name':
      return trimmed.length < 2
        ? 'Please enter your name (at least 2 characters).'
        : undefined;
    case 'email':
      return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
        ? 'Please enter a valid email address.'
        : undefined;
    case 'subject':
      return trimmed.length < 3
        ? 'Please provide a brief subject (at least 3 characters).'
        : undefined;
    case 'message':
      return trimmed.length < 10
        ? 'Please enter a message of at least 10 characters.'
        : undefined;
  }
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const field of FIELD_ORDER) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

export function Contact({ onPlaceholderClick }: ContactProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    // Re-check immediately once a field has shown an error so error clears as soon as fixed
    if (errors[field]) {
      const updatedError = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: updatedError }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleFieldBlur = (field: keyof FormValues) => {
    const current = values[field];
    if (!current.trim()) return;
    const error = validateField(field, current);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleCopyMessage = async () => {
    const formatted = `Name: ${values.name}\nEmail: ${values.email}\nSubject: ${values.subject}\n\n${values.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalid = FIELD_ORDER.find((f) => validationErrors[f]);
      if (firstInvalid) {
        document.getElementById(FIELD_IDS[firstInvalid])?.focus();
      }
      return;
    }

    const endpoint = PORTFOLIO_DATA.contact.formEndpoint.trim();
    if (!endpoint) {
      setSubmitState({
        status: 'not_configured',
        message:
          'Your message passed validation, but no live backend or email service endpoint is configured yet (contact.formEndpoint in src/data/portfolio.ts is empty). Rather than pretending it was sent, you can send it via Gmail or copy the formatted message below.',
      });
      return;
    }

    setSubmitState({ status: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setSubmitState({
        status: 'sent',
        message: 'Thank you! Your message has been delivered.',
      });
      setValues(INITIAL_VALUES);
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Unable to send the message right now. Please try again later or copy your message below.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Get In Touch"
        title={PORTFOLIO_DATA.contact.heading}
        description={PORTFOLIO_DATA.contact.description}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <Reveal className="space-y-4 lg:col-span-5">
          <div className="glass-card rounded-3xl p-6 sm:p-7">
            <h3 className="font-display text-lg font-bold text-white">
              Contact Channels
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              Open to fresher Software Developer / Python Developer placement
              opportunities and academic collaborations.
            </p>

            <div className="mt-6 space-y-3.5">
              {/* Email */}
              <SmartLink
                link={PORTFOLIO_DATA.socials.email}
                onPlaceholderClick={onPlaceholderClick}
                className="flex min-h-[56px] w-full items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-slate-950/65 p-4 text-left transition hover:border-cyan-400/45 hover:bg-slate-900/75"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-400">Email</p>
                  <p className="truncate font-mono text-xs text-slate-200 sm:text-sm">
                    {PORTFOLIO_DATA.socials.email.placeholderDisplay}
                  </p>
                </div>
              </SmartLink>

              {/* LinkedIn */}
              <SmartLink
                link={PORTFOLIO_DATA.socials.linkedin}
                onPlaceholderClick={onPlaceholderClick}
                className="flex min-h-[56px] w-full items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-slate-950/65 p-4 text-left transition hover:border-blue-400/45 hover:bg-slate-900/75"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-400">LinkedIn</p>
                  <p className="truncate font-mono text-xs text-slate-200 sm:text-sm">
                    {PORTFOLIO_DATA.socials.linkedin.placeholderDisplay}
                  </p>
                </div>
              </SmartLink>

              {/* GitHub */}
              <SmartLink
                link={PORTFOLIO_DATA.socials.github}
                onPlaceholderClick={onPlaceholderClick}
                className="flex min-h-[56px] w-full items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-slate-950/65 p-4 text-left transition hover:border-violet-400/45 hover:bg-slate-900/75"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-400">GitHub</p>
                  <p className="truncate font-mono text-xs text-violet-200 sm:text-sm">
                    {PORTFOLIO_DATA.socials.github.url}
                  </p>
                </div>
              </SmartLink>
            </div>
          </div>
        </Reveal>

        {/* Contact Form */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="glass-card rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Name <span className="text-violet-400">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  onBlur={() => handleFieldBlur('name')}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`min-h-[44px] w-full rounded-xl border bg-slate-950/75 px-4 py-2.5 text-base text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 sm:text-sm ${
                    errors.name
                      ? 'border-rose-500/70 focus:ring-rose-500/40'
                      : 'border-slate-800 focus:border-violet-500/60 focus:ring-violet-500/25'
                  }`}
                />
                {errors.name ? (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Email <span className="text-violet-400">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  onBlur={() => handleFieldBlur('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'contact-email-error' : undefined
                  }
                  className={`min-h-[44px] w-full rounded-xl border bg-slate-950/75 px-4 py-2.5 text-base text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 sm:text-sm ${
                    errors.email
                      ? 'border-rose-500/70 focus:ring-rose-500/40'
                      : 'border-slate-800 focus:border-violet-500/60 focus:ring-violet-500/25'
                  }`}
                />
                {errors.email ? (
                  <p
                    id="contact-email-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Subject <span className="text-violet-400">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={(e) => handleFieldChange('subject', e.target.value)}
                onBlur={() => handleFieldBlur('subject')}
                placeholder="Placement inquiry, collaboration, or feedback"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={
                  errors.subject ? 'contact-subject-error' : undefined
                }
                className={`min-h-[44px] w-full rounded-xl border bg-slate-950/75 px-4 py-2.5 text-base text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 sm:text-sm ${
                  errors.subject
                    ? 'border-rose-500/70 focus:ring-rose-500/40'
                    : 'border-slate-800 focus:border-violet-500/60 focus:ring-violet-500/25'
                }`}
              />
              {errors.subject ? (
                <p
                  id="contact-subject-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.subject}</span>
                </p>
              ) : null}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Message <span className="text-violet-400">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={values.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                onBlur={() => handleFieldBlur('message')}
                placeholder="Write your message..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                className={`w-full resize-y rounded-xl border bg-slate-950/75 px-4 py-3 text-base text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 sm:text-sm ${
                  errors.message
                    ? 'border-rose-500/70 focus:ring-rose-500/40'
                    : 'border-slate-800 focus:border-violet-500/60 focus:ring-violet-500/25'
                }`}
              />
              {errors.message ? (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.message}</span>
                </p>
              ) : null}
            </div>

            {/* Honest status banner */}
            {submitState.status === 'not_configured' ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100"
              >
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <div className="space-y-2.5">
                    <p>{submitState.message}</p>
                    <div className="flex flex-wrap gap-2.5">
                      {!PORTFOLIO_DATA.socials.email.isPlaceholder ? (
                        <a
                          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                            PORTFOLIO_DATA.socials.email.placeholderDisplay
                          )}&su=${encodeURIComponent(
                            values.subject
                          )}&body=${encodeURIComponent(
                            `From: ${values.name} (${values.email})\n\n${values.message}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-3.5 py-2 font-mono text-[11px] font-semibold text-white transition hover:brightness-110"
                        >
                          <Send className="h-3.5 w-3.5" />
                          <span>Send via Gmail</span>
                        </a>
                      ) : null}

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-amber-300/30 bg-amber-400/15 px-3.5 py-2 font-mono text-[11px] font-medium text-amber-100 transition hover:bg-amber-400/25"
                      >
                        {copiedMessage ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied to clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy formatted message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {submitState.status === 'sent' ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex items-center gap-2.5 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-xs text-emerald-200"
              >
                <Check className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>{submitState.message}</span>
              </div>
            ) : null}

            {submitState.status === 'error' ? (
              <div
                role="alert"
                className="mt-5 flex items-center gap-2.5 rounded-2xl border border-rose-400/35 bg-rose-500/10 p-4 text-xs text-rose-200"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-300" />
                <span>{submitState.message}</span>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[11px] text-slate-400">
                Required fields marked with <span className="text-violet-400">*</span>
              </p>
              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submitState.status === 'submitting'
                    ? 'Sending...'
                    : 'Send Message'}
                </span>
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
