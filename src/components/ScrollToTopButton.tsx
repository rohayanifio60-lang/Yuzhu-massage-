import { ArrowUp } from 'lucide-react';

interface ScrollToTopButtonProps {
  visible: boolean;
  onClick: () => void;
}

export function ScrollToTopButton({ visible, onClick }: ScrollToTopButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Kembali ke atas"
      tabIndex={visible ? 0 : -1}
      className={`bottom-nav-offset fixed right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#DFE7E3] bg-[#14533D] text-white shadow-lg transition-all duration-200 hover:bg-[#0F3E2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D] md:right-6 md:bottom-6 md:h-12 md:w-12 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" strokeWidth={2} />
    </button>
  );
}
