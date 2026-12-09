import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Globe, Mail, Send, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface EmailModalProps {
  email: string | null;
  onClose: () => void;
}

export function EmailModal({ email, onClose }: EmailModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!email) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [email, onClose]);

  const handleCopy = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const encodedEmail = email ? encodeURIComponent(email) : '';
  const gmailUrl = email
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedEmail}`
    : '#';
  const outlookUrl = email
    ? `https://outlook.live.com/mail/0/deeplink/compose?to=${encodedEmail}`
    : '#';
  const edgeUrl = email ? `microsoft-edge:${gmailUrl}` : '#';
  const mailtoUrl = email ? `mailto:${email}` : '#';

  return (
    <AnimatePresence>
      {email ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="glass-card relative w-full max-w-md rounded-2xl p-6 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close email options"
              className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3
                  id="email-modal-title"
                  className="font-display text-lg font-semibold text-white"
                >
                  Email Swamy Pyla
                </h3>
                <p className="text-xs text-slate-400">
                  Choose how you want to send an email
                </p>
              </div>
            </div>

            <div className="mb-5 flex items-center justify-between gap-2 rounded-xl border border-slate-700/70 bg-slate-950/80 px-3.5 py-2.5">
              <span className="truncate font-mono text-sm text-cyan-200">
                {email}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                <span>Compose in Gmail (Web)</span>
              </a>

              <a
                href={outlookUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-400/35 bg-blue-500/12 px-4 py-2.5 text-sm font-medium text-blue-200 transition hover:border-blue-400/60 hover:text-white"
              >
                <Mail className="h-4 w-4 text-blue-300" />
                <span>Compose in Microsoft Outlook</span>
              </a>

              <a
                href={edgeUrl}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-white"
              >
                <Globe className="h-4 w-4 text-sky-300" />
                <span>Open in Microsoft Edge (Windows)</span>
              </a>

              <a
                href={mailtoUrl}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
              >
                <ExternalLink className="h-4 w-4 text-cyan-300" />
                <span>Open Default Mail App</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
