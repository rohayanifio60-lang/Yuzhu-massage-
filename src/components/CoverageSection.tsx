import { ArrowUpRight, MapPin } from 'lucide-react';
import { REGIONS } from '../data/content';
import type { RegionArticle } from '../types';
import { buildRegionWhatsappMessage, buildWhatsappUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CoverageSectionProps {
  onReadArticle: (region: RegionArticle) => void;
}

export function CoverageSection({ onReadArticle }: CoverageSectionProps) {
  return (
    <section
      id="wilayah"
      className="scroll-mt-20 bg-[#12201B] py-14 text-[#F6F8F7] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#9AC6B2] sm:text-sm">
              Jangkauan Layanan · 24 Jam
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Melayani seluruh 5 wilayah DKI Jakarta
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#C7D6CF]">
            Terapis siap datang ke rumah, apartemen, maupun hotel di seluruh area Jakarta setiap hari tanpa libur.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
          {REGIONS.map((region) => {
            const waHref = buildWhatsappUrl(buildRegionWhatsappMessage(region.id));
            return (
              <article
                key={region.id}
                className="flex flex-col rounded-2xl border border-[#284238] bg-[#182B24] p-5 transition-colors hover:border-[#416B5B]"
              >
                <div className="flex items-center justify-between gap-2 text-[#9AC6B2]">
                  <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span className="text-xs font-medium">{region.shortLabel}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {region.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#C7D6CF]">
                  {region.areasCovered.slice(0, 5).join(', ')}, dll.
                </p>

                <div className="mt-5 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => onReadArticle(region)}
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-[#3B5C4F] bg-transparent px-3 text-xs font-semibold text-[#F6F8F7] whitespace-nowrap transition-colors hover:border-[#9AC6B2] hover:bg-[#1F372E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9AC6B2]"
                  >
                    <span>Baca Artikel</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[#168A47] px-3 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#12743B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9AC6B2]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>Booking Area Ini</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
