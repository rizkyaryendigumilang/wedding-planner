import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Copy, Check, Landmark, X } from "lucide-react";
import { toast } from "sonner";
import { Card, Button } from "./ui";
import { modalBackdropVariants, modalDialogVariants } from "../lib/motion";
import { useModalA11y } from "../lib/useModalA11y";
import { triggerHaptic } from "../lib/haptic";
import {
  SUPPORT_DEVELOPER_INFO,
  copySupportAccountNumber,
} from "../lib/supportDeveloper";

function SupportDeveloperBody({ compact = false }) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyAccount = async () => {
    const ok = await copySupportAccountNumber(SUPPORT_DEVELOPER_INFO.accountNumber);
    if (ok) {
      triggerHaptic("success");
      setCopied(true);
      toast.success("No. rekening Bank BCA berhasil disalin.");
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => setCopied(false), 2200);
    } else {
      toast.error("Tidak dapat menyalin otomatis. Silakan salin manual: 3030603728");
    }
  };

  return (
    <div className={compact ? "space-y-3.5" : "space-y-4"}>
      <div className="space-y-2 text-xs text-ink-muted leading-relaxed">
        {SUPPORT_DEVELOPER_INFO.paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </div>

      {/* Kotak Informasi Rekening — kontras lembut & 1-klik salin */}
      <div className="p-4 rounded-2xl bg-canvas-sunken/70 dark:bg-night-sunken/70 border border-line dark:border-night-line space-y-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
          {SUPPORT_DEVELOPER_INFO.ctaHeading}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-canvas-card dark:bg-night-card border border-line dark:border-night-line grid place-items-center text-ink-muted shrink-0">
              <Landmark size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-ink dark:text-stone-100">
                {SUPPORT_DEVELOPER_INFO.bankName}
              </p>
              <p className="text-xs text-ink-muted mt-0.5 flex items-baseline gap-1.5 flex-wrap">
                <span>No. Rekening:</span>
                <span className="font-mono text-sm sm:text-base font-semibold tracking-wider tabular-nums text-ink dark:text-stone-50 select-all">
                  {SUPPORT_DEVELOPER_INFO.accountNumber}
                </span>
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant={copied ? "primary" : "outline"}
            size="sm"
            icon={copied ? Check : Copy}
            onClick={handleCopyAccount}
            className="shrink-0 self-start sm:self-center"
          >
            {copied ? "Tersalin" : "Salin No. Rek"}
          </Button>
        </div>
      </div>

      <div className="space-y-1.5 pt-0.5">
        <p className="text-xs text-ink-muted leading-relaxed">
          {SUPPORT_DEVELOPER_INFO.closing}
        </p>
        <p className="text-[11px] italic text-ink-faint">
          {SUPPORT_DEVELOPER_INFO.tagline}
        </p>
      </div>
    </div>
  );
}

/**
 * Kartu kontekstual Support Developer untuk halaman Bantuan & Pengaturan -> Sistem.
 */
export function SupportDeveloperCard({ compact = false, className = "" }) {
  return (
    <Card className={className}>
      <div className="flex items-start gap-3.5 mb-3.5">
        <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 grid place-items-center shrink-0">
          <Heart size={18} />
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-base text-ink dark:text-stone-100 leading-snug">
            {SUPPORT_DEVELOPER_INFO.title}
          </h3>
          <p className="text-[11px] text-ink-faint mt-0.5">
            Dukungan sukarela untuk pengembangan berkelanjutan
          </p>
        </div>
      </div>

      <SupportDeveloperBody compact={compact} />
    </Card>
  );
}

function SupportDeveloperModalDialog({ onClose }) {
  useModalA11y(true, onClose);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-developer-modal-title"
    >
      <motion.div
        variants={modalBackdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        onClick={onClose}
        className="absolute inset-0 bg-ink/50 dark:bg-black/75 backdrop-blur-sm"
      />

      <motion.div
        variants={modalDialogVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className="relative w-full max-w-md rounded-3xl bg-canvas-card dark:bg-night-card border border-line dark:border-night-line p-5 sm:p-6 shadow-lift z-10 max-h-[90dvh] overflow-y-auto scroll-area"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-ink-muted hover:text-ink dark:hover:text-stone-100 hover:bg-canvas-sunken dark:hover:bg-night-sunken transition focus-ring"
          aria-label="Tutup"
        >
          <X size={18} />
        </button>

        <div className="flex items-start gap-3.5 mb-4 pr-8">
          <div className="w-11 h-11 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 grid place-items-center shrink-0">
            <Heart size={20} />
          </div>
          <div className="min-w-0">
            <h3
              id="support-developer-modal-title"
              className="font-display font-semibold text-lg text-ink dark:text-stone-100"
            >
              {SUPPORT_DEVELOPER_INFO.title}
            </h3>
            <p className="text-xs text-ink-muted mt-0.5">
              Apresiasi &amp; dukungan sukarela pengembangan aplikasi
            </p>
          </div>
        </div>

        <SupportDeveloperBody />

        <div className="flex items-center justify-end pt-4 mt-4 border-t border-line/60 dark:border-night-line/60">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Tutup
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Modal ringkas Support Developer yang dibuka dari footer sidebar & drawer mobile.
 */
export function SupportDeveloperModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && <SupportDeveloperModalDialog onClose={onClose} />}
    </AnimatePresence>
  );
}
