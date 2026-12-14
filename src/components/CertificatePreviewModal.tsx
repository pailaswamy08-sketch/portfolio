import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CertificateItem } from '../data/portfolio';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';

interface CertificatePreviewModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

const MIN_ZOOM = 0.6;
const MAX_ZOOM = 2.4;
const ZOOM_STEP = 0.25;

export function CertificatePreviewModal({
  certificate,
  onClose,
}: CertificatePreviewModalProps) {
  const [zoom, setZoom] = useState(1);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useDialogAccessibility(Boolean(certificate), onClose, dialogRef);

  useEffect(() => {
    if (!certificate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === '+' || event.key === '=') {
        setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
      } else if (event.key === '-') {
        setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
      } else if (event.key === '0') {
        setZoom(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate]);

  const handleZoomIn = () =>
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const handleZoomOut = () =>
    setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const handleResetZoom = () => setZoom(1);

  return (
    <AnimatePresence>
      {certificate ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-md"
          onClick={onClose}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            className="flex h-full flex-col focus:outline-none"
          >
            {/* Top Full-Screen Toolbar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-[#080c17]/95 px-4 py-3 sm:px-6"
            >
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-400/50 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>
                <div className="min-w-0">
                  <h3
                    id="certificate-modal-title"
                    className="truncate font-display text-sm font-bold text-white sm:text-base"
                  >
                    {certificate.title}
                  </h3>
                  <p className="truncate text-xs text-slate-400">
                    {certificate.issuerLabel ?? 'Issued by'}:{' '}
                    {certificate.issuer}
                    {certificate.issueDate ? ` · ${certificate.issueDate}` : ''}
                  </p>
                </div>
              </div>

              {/* Zoom + PDF Actions */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white disabled:opacity-40"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="tabular-nums min-w-[3.25rem] text-center font-mono text-xs font-semibold text-slate-200">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Zoom in"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white disabled:opacity-40"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    aria-label="Reset zoom"
                    title="Reset zoom (100%)"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>

                <a
                  href={certificate.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-blue-400/50 hover:text-white sm:inline-flex"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open PDF</span>
                </a>

                <a
                  href={certificate.pdfUrl}
                  download={certificate.pdfFileName}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-300 transition hover:border-rose-400/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable & Zoomable Certificate Canvas */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex-1 overflow-auto p-4 sm:p-8"
            >
              <div className="flex min-h-full items-center justify-center">
                <div
                  style={{
                    width: `${Math.round(zoom * 100)}%`,
                    maxWidth: zoom <= 1 ? '920px' : 'none',
                    transition: 'width 180ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="mx-auto overflow-hidden rounded-2xl border border-slate-700/80 bg-white shadow-2xl shadow-black/70"
                >
                  <img
                    src={certificate.previewImage}
                    alt={`${certificate.title} certificate`}
                    className="block h-auto w-full select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
