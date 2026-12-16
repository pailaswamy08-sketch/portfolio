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
import { SectionHeading } from './MotionPrimitives';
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
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        PORTFOLIO_DATA.socials.email.placeholderDisplay
      );
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted context
    }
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
          'No live email backend is configured yet. Send your message via Gmail or copy it below.',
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
        title="Let's Connect"
        accentWord="Connect"
        description={PORTFOLIO_DATA.contact.description}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <div className="lg:col-span-5">
          <div className="surface-card h-full rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-white">
              Reach Me Directly
            </h3>
            <p className="mt-2 text-base leading-relaxed text-slate-300">
              Open to fresher Software Developer and Python Developer
              opportunities.
            </p>

            <div className="mt-6 space-y-3.5">
              {/* Email + Quick Copy */}
              <div className="flex items-stretch gap-2">
                <SmartLink
                  link={PORTFOLIO_DATA.socials.email}
                  onPlaceholderClick={onPlaceholderClick}
                  className="flex min-h-[56px] min-w-0 flex-1 items-center gap-3.5 rounded-2xl border border-[#232836] bg-[#0a0c10] p-4 text-left transition hover:border-emerald-400/60"
                >
                  <Mail
                    className="h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-400">Email</p>
                    <p className="wrap-anywhere text-sm font-medium text-slate-100">
                      {PORTFOLIO_DATA.socials.email.placeholderDisplay}
                    </p>
                  </div>
                </SmartLink>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="flex min-w-[48px] shrink-0 items-center justify-center rounded-2xl border border-[#232836] bg-[#0a0c10] px-3 text-slate-300 transition hover:border-emerald-400/60 hover:text-emerald-300"
                >
                  {copiedEmail ? (
                    <Check
                      className="h-4 w-4 text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <SmartLink
                link={PORTFOLIO_DATA.socials.linkedin}
                onPlaceholderClick={onPlaceholderClick}
                className="flex min-h-[56px] w-full items-center gap-3.5 rounded-2xl border border-[#232836] bg-[#0a0c10] p-4 text-left transition hover:border-sky-400/60"
              >
                <LinkedInIcon className="h-5 w-5 shrink-0 text-sky-400" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-400">LinkedIn</p>
                  <p className="wrap-anywhere text-sm font-medium text-slate-100">
                    {PORTFOLIO_DATA.socials.linkedin.placeholderDisplay}
                  </p>
                </div>
              </SmartLink>

              {/* GitHub */}
              <SmartLink
                link={PORTFOLIO_DATA.socials.github}
                onPlaceholderClick={onPlaceholderClick}
                className="flex min-h-[56px] w-full items-center gap-3.5 rounded-2xl border border-[#232836] bg-[#0a0c10] p-4 text-left transition hover:border-emerald-400/60"
              >
                <GitHubIcon className="h-5 w-5 shrink-0 text-slate-200" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-400">GitHub</p>
                  <p className="wrap-anywhere text-sm font-medium text-slate-100">
                    {PORTFOLIO_DATA.socials.github.placeholderDisplay}
                  </p>
                </div>
              </SmartLink>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="surface-card rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium text-slate-200"
                >
                  Name <span className="text-emerald-400">*</span>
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
                  className={`min-h-[48px] w-full rounded-xl border bg-[#0a0c10] px-4 py-2.5 text-base text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-rose-500/70 focus:ring-rose-500/40'
                      : 'border-[#232836] focus:border-emerald-500 focus:ring-emerald-500/25'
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
                  className="mb-1.5 block text-sm font-medium text-slate-200"
                >
                  Email <span className="text-emerald-400">*</span>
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
                  className={`min-h-[48px] w-full rounded-xl border bg-[#0a0c10] px-4 py-2.5 text-base text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-rose-500/70 focus:ring-rose-500/40'
                      : 'border-[#232836] focus:border-emerald-500 focus:ring-emerald-500/25'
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
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                Subject <span className="text-emerald-400">*</span>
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
                className={`min-h-[48px] w-full rounded-xl border bg-[#0a0c10] px-4 py-2.5 text-base text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                  errors.subject
                    ? 'border-rose-500/70 focus:ring-rose-500/40'
                    : 'border-[#232836] focus:border-emerald-500 focus:ring-emerald-500/25'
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
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                Message <span className="text-emerald-400">*</span>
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
                className={`w-full resize-y rounded-xl border bg-[#0a0c10] px-4 py-3 text-base text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                  errors.message
                    ? 'border-rose-500/70 focus:ring-rose-500/40'
                    : 'border-[#232836] focus:border-emerald-500 focus:ring-emerald-500/25'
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

            {submitState.status === 'not_configured' ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-xl border border-amber-400/35 bg-[#20190c] p-4 text-xs leading-relaxed text-amber-100"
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
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
                        >
                          <Send className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send via Gmail</span>
                        </a>
                      ) : null}

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-amber-300/30 bg-[#2d2310] px-3.5 py-2 text-xs font-medium text-amber-100 transition hover:bg-[#382b13]"
                      >
                        {copiedMessage ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy message</span>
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
                className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-400/35 bg-[#12261c] p-4 text-sm text-emerald-200"
              >
                <Check className="h-4 w-4 shrink-0 text-emerald-300" />
                <span>{submitState.message}</span>
              </div>
            ) : null}

            {submitState.status === 'error' ? (
              <div
                role="alert"
                className="mt-5 flex items-center gap-2.5 rounded-xl border border-rose-400/35 bg-[#261217] p-4 text-sm text-rose-200"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-300" />
                <span>{submitState.message}</span>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-400">
                Required fields marked with{' '}
                <span className="text-emerald-400">*</span>
              </p>
              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {submitState.status === 'submitting'
                    ? 'Sending...'
                    : 'Send Message'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
