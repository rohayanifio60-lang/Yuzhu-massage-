import type { RegionArticle } from '../types';
import { buildRegionWhatsappMessage, buildWhatsappUrl } from '../utils/whatsapp';
import { SheetModal } from './SheetModal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ArticleModalProps {
  region: RegionArticle | null;
  onClose: () => void;
  onBookRegion: (region: RegionArticle) => void;
}

export function ArticleModal({
  region,
  onClose,
  onBookRegion,
}: ArticleModalProps) {
  const waHref = region
    ? buildWhatsappUrl(buildRegionWhatsappMessage(region.id))
    : '#';

  return (
    <SheetModal
      isOpen={region !== null}
      onClose={onClose}
      title={region ? region.articleTitle : 'Artikel Wilayah'}
      subtitle={
        region ? `${region.name} · ${region.readTime} · Buka Setiap Hari · 24 Jam` : undefined
      }
      maxWidthClass="md:max-w-2xl"
      footer={
        region ? (
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={() => onBookRegion(region)}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#C8D5CF] bg-white px-5 text-sm font-semibold text-[#12201B] whitespace-nowrap transition-colors hover:border-[#14533D] hover:text-[#14533D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
            >
              Isi Form Booking
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#12743B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Booking {region.name}</span>
            </a>
          </div>
        ) : undefined
      }
    >
      {region ? (
        <div className="space-y-6">
          <p className="font-display text-lg leading-snug text-[#14533D]">
            {region.headline}
          </p>

          <div className="space-y-4 text-sm leading-relaxed text-[#31453E] sm:text-[15px]">
            {region.articleParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="border-t border-[#DFE7E3] pt-5">
            <h3 className="font-display text-lg font-semibold text-[#12201B]">
              Keunggulan Layanan di {region.name}
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#4C6058]">
              {region.serviceHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14533D]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#DFE7E3] bg-[#F6F8F7] p-4">
            <h3 className="text-sm font-semibold text-[#12201B]">
              Kawasan yang Dilayani di {region.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4C6058]">
              {region.areasCovered.join(' · ')}
            </p>
          </div>
        </div>
      ) : null}
    </SheetModal>
  );
}
