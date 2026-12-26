import { useEffect, useId, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface SheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  maxWidthClass?: string;
}

export function SheetModal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  maxWidthClass = 'md:max-w-xl',
}: SheetModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className="animate-modal-fade fixed inset-0 bg-[#12201B]/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`animate-sheet-up relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[24px] border border-[#DFE7E3] bg-white text-[#12201B] shadow-2xl md:max-h-[88vh] md:rounded-[22px] ${maxWidthClass}`}
      >
        {/* Android bottom sheet drag handle */}
        <div className="flex justify-center pt-2.5 pb-1 md:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-[#C7D5CE]" />
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-[#DFE7E3] px-5 py-4 md:px-6">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="font-display text-xl font-semibold leading-snug text-[#12201B] md:text-2xl"
            >
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1 text-sm text-[#4C6058]">{subtitle}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFE7E3] text-[#12201B] transition-colors hover:bg-[#F6F8F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 md:px-6">
          {children}
        </div>

        {footer ? (
          <div className="border-t border-[#DFE7E3] bg-[#F6F8F7] px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] md:px-6 md:py-4">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
