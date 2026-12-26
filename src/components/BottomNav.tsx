import { BookOpen, Home, Sparkles } from 'lucide-react';
import { buildGeneralWhatsappMessage, buildWhatsappUrl } from '../utils/whatsapp';
import type { NavTabId } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BottomNavProps {
  activeTab: NavTabId;
  onNavigate: (tab: NavTabId) => void;
}

export function BottomNav({ activeTab, onNavigate }: BottomNavProps) {
  const waHref = buildWhatsappUrl(buildGeneralWhatsappMessage());

  const navItems: Array<{
    id: NavTabId;
    label: string;
    href: string;
    icon: typeof Home;
  }> = [
    { id: 'beranda', label: 'Beranda', href: '#beranda', icon: Home },
    { id: 'layanan', label: 'Layanan', href: '#layanan', icon: Sparkles },
    { id: 'artikel', label: 'Artikel', href: '#artikel', icon: BookOpen },
  ];

  return (
    <nav
      aria-label="Navigasi bawah seluler"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#DFE7E3] bg-white/95 backdrop-blur-md md:hidden"
    >
      <div className="grid h-16 grid-cols-4 items-center px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D] ${
                isActive ? 'text-[#14533D]' : 'text-[#5A6D65] hover:text-[#12201B]'
              }`}
            >
              <span
                className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                  isActive ? 'bg-[#14533D]/12' : 'bg-transparent'
                }`}
              >
                <Icon
                  className="h-[19px] w-[19px]"
                  strokeWidth={isActive ? 2.25 : 1.75}
                />
              </span>
              <span
                className={`text-[11px] leading-none whitespace-nowrap ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </a>
          );
        })}

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-1 text-[#168A47] transition-colors hover:bg-[#168A47]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168A47]"
        >
          <span className="flex h-7 w-12 items-center justify-center rounded-full bg-[#168A47]/12">
            <WhatsAppIcon className="h-[19px] w-[19px]" />
          </span>
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
            WA 24 Jam
          </span>
        </a>
      </div>
    </nav>
  );
}
