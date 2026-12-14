import { AnimatePresence, motion } from 'framer-motion';
import { FileCode2, Info, X } from 'lucide-react';
import { useRef } from 'react';
import type { PlaceholderLink } from '../data/portfolio';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';

interface PlaceholderModalProps {
  item: PlaceholderLink | null;
  onClose: () => void;
}

export function PlaceholderModal({ item, onClose }: PlaceholderModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useDialogAccessibility(Boolean(item), onClose, dialogRef);

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="placeholder-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="glass-card relative w-full max-w-md rounded-2xl p-6 text-slate-100 focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close placeholder notice"
              className="absolute top-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex items-center gap-3 pr-10">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-300">
                <Info className="h-5 w-5" />
              </div>
              <div>
                <h3
                  id="placeholder-modal-title"
                  className="font-display text-lg font-semibold text-white"
                >
                  {item.label} — Editable Placeholder
                </h3>
                <p className="text-xs text-slate-400">
                  Not yet linked to a live URL
                </p>
              </div>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-slate-300">
              This link is intentionally kept as an editable placeholder so no
              unverified details or broken URLs are shown.
            </p>

            <div className="mb-5 rounded-xl border border-slate-700/70 bg-slate-950/80 p-3.5">
              <div className="mb-1.5 flex items-center gap-2 font-mono text-xs text-violet-300">
                <FileCode2 className="h-3.5 w-3.5" />
                <span>How to configure</span>
              </div>
              <p className="font-mono text-xs break-words text-slate-300">
                {item.editLocationHint}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Current placeholder:{' '}
                <span className="text-slate-200">{item.placeholderDisplay}</span>
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:brightness-110"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
