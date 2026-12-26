import { BUSINESS } from '../data/content';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  onOpenBooking: () => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#DFE7E3] bg-[#F6F8F7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-16 md:px-8">
        <a
          href="#beranda"
          className="font-display text-lg font-semibold tracking-tight text-[#14533D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14533D] md:text-xl"
        >
          {BUSINESS.headerName}
        </a>

        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-4 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#12743B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>Pesan WA</span>
        </button>
      </div>
    </header>
  );
}
