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
  onEmailClick: (emailAddress: string) => void;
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

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject (at least 3 characters).';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export function Contact({ onPlaceholderClick, onEmailClick }: ContactProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle' });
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
      return;
    }

    const endpoint = PORTFOLIO_DATA.contact.formEndpoint.trim();
    if (!endpoint) {
      setSubmitState({
        status: 'not_configured',
        message:
          'Your message passed validation, but no live backend or email service endpoint is configured yet (contact.formEndpoint in src/data/portfolio.ts is empty). Rather than pretending it was sent, you can copy your formatted message below or reach out via GitHub.',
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
            <p className="mt-1.5 text-sm text-slate-400">
              Open to fresher Software Developer / Python Developer placement
              opportunities and academic collaborations.
            </p>

            <div className="mt-6 space-y-3.5">
              {/* Email */}
              <SmartLink
                link={PORTFOLIO_DATA.socials.email}
                onPlaceholderClick={onPlaceholderClick}
                onEmailClick={onEmailClick}
                className="flex w-full items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-slate-950/65 p-4 text-left transition hover:border-cyan-400/40 hover:bg-slate-900/75"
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

              {/* LinkedIn Placeholder */}
              <SmartLink
                link={PORTFOLIO_DATA.socials.linkedin}
                onPlaceholderClick={onPlaceholderClick}
                className="flex w-full items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-slate-950/65 p-4 text-left transition hover:border-blue-400/40 hover:bg-slate-900/75"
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

              {/* GitHub (Verified URL) */}
              <SmartLink
                link={PORTFOLIO_DATA.socials.github}
                onPlaceholderClick={onPlaceholderClick}
                className="flex w-full items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-slate-950/65 p-4 text-left transition hover:border-violet-400/45 hover:bg-slate-900/75"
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
                  value={values.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-rose-500/70 focus:ring-rose-500/40'
                      : 'border-slate-800 focus:border-violet-500/60 focus:ring-violet-500/25'
                  }`}
                />
                {errors.name ? (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.name}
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
                  value={values.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-rose-500/70 focus:ring-rose-500/40'
                      : 'border-slate-800 focus:border-violet-500/60 focus:ring-violet-500/25'
                  }`}
                />
                {errors.email ? (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.email}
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
                placeholder="Placement inquiry, collaboration, or feedback"
                aria-invalid={Boolean(errors.subject)}
                className={`w-full rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                  errors.subject
                    ? 'border-rose-500/70 focus:ring-rose-500/40'
                    : 'border-slate-800 focus:border-violet-500/60 focus:ring-violet-500/25'
                }`}
              />
              {errors.subject ? (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.subject}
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
                placeholder="Write your message..."
                aria-invalid={Boolean(errors.message)}
                className={`w-full resize-y rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 ${
                  errors.message
                    ? 'border-rose-500/70 focus:ring-rose-500/40'
                    : 'border-slate-800 focus:border-violet-500/60 focus:ring-violet-500/25'
                }`}
              />
              {errors.message ? (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.message}
                </p>
              ) : null}
            </div>

            {/* Honest status banner */}
            {submitState.status === 'not_configured' ? (
              <div
                role="status"
                className="mt-5 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100"
              >
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <div className="space-y-2.5">
                    <p>{submitState.message}</p>
                    <div className="flex flex-wrap gap-2">
                      {!PORTFOLIO_DATA.socials.email.isPlaceholder &&
                      PORTFOLIO_DATA.socials.email.url.startsWith('mailto:') ? (
                        <a
                          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                            PORTFOLIO_DATA.socials.email.url.replace(
                              /^mailto:/i,
                              ''
                            )
                          )}&su=${encodeURIComponent(
                            values.subject
                          )}&body=${encodeURIComponent(
                            `From: ${values.name} (${values.email})\n\n${values.message}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-3 py-1.5 font-mono text-[11px] font-semibold text-white transition hover:brightness-110"
                        >
                          <Send className="h-3.5 w-3.5" />
                          <span>Send via Gmail</span>
                        </a>
                      ) : null}

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/30 bg-amber-400/15 px-3 py-1.5 font-mono text-[11px] font-medium text-amber-100 transition hover:bg-amber-400/25"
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
                Client-side validation active
              </p>
              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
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
