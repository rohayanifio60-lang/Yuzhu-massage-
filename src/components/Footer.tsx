import { ArrowUp } from 'lucide-react';
import { BUSINESS, REGIONS, SERVICES } from '../data/content';
import type { RegionArticle, ServiceItem } from '../types';
import { buildGeneralWhatsappMessage, buildWhatsappUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onSelectService: (service: ServiceItem) => void;
  onSelectRegion: (region: RegionArticle) => void;
  onScrollToTop: () => void;
}

export function Footer({
  onSelectService,
  onSelectRegion,
  onScrollToTop,
}: FooterProps) {
  const waHref = buildWhatsappUrl(buildGeneralWhatsappMessage());

  return (
    <footer className="border-t border-[#DFE7E3] bg-white pb-24 text-[#12201B] md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:px-8 md:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-tight text-[#14533D]">
              {BUSINESS.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4C6058]">
              {BUSINESS.footerSummary}
            </p>
            <p className="mt-3 text-xs font-medium text-[#14533D]">
              {BUSINESS.hoursLabel} · {BUSINESS.whatsappDisplay}
            </p>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#12743B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Hubungi via WhatsApp</span>
            </a>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-base font-semibold text-[#12201B]">
              Layanan
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#4C6058]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-left transition-colors hover:text-[#14533D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-base font-semibold text-[#12201B]">
              Wilayah Jakarta
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#4C6058]">
              {REGIONS.map((region) => (
                <li key={region.id}>
                  <button
                    type="button"
                    onClick={() => onSelectRegion(region)}
                    className="text-left transition-colors hover:text-[#14533D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    {region.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#DFE7E3] pt-6 text-sm text-[#4C6058] sm:flex-row sm:items-center">
          <p>
            © 2026 {BUSINESS.name} · {BUSINESS.domain}
          </p>

          <button
            type="button"
            onClick={onScrollToTop}
            className="inline-flex h-10 items-center gap-1.5 font-medium text-[#14533D] transition-colors hover:text-[#0F3E2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
          >
            <span>Kembali ke atas</span>
            <ArrowUp className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </footer>
  );
}
