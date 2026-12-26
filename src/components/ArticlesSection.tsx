import { ArrowRight } from 'lucide-react';
import { REGIONS } from '../data/content';
import type { RegionArticle, RegionFilterId } from '../types';
import {
  buildRegionWhatsappMessage,
  buildWhatsappUrl,
  filterRegionsById,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ArticlesSectionProps {
  activeFilter: RegionFilterId;
  onChangeFilter: (filter: RegionFilterId) => void;
  onReadArticle: (region: RegionArticle) => void;
}

export function ArticlesSection({
  activeFilter,
  onChangeFilter,
  onReadArticle,
}: ArticlesSectionProps) {
  const filteredRegions = filterRegionsById(REGIONS, activeFilter);

  const filterOptions: Array<{ id: RegionFilterId; label: string }> = [
    { id: 'semua', label: 'Semua Wilayah' },
    ...REGIONS.map((region) => ({ id: region.id, label: region.name })),
  ];

  return (
    <section
      id="artikel"
      className="scroll-mt-20 border-b border-[#DFE7E3] bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#14533D] sm:text-sm">
            Panduan &amp; Artikel Wilayah
          </p>
          <h2
            className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-tight text-[#12201B]"
            style={{ textWrap: 'balance' }}
          >
            Informasi layanan per wilayah Jakarta
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4C6058]">
            Pilih wilayah Anda untuk membaca ringkasan cakupan kawasan dan memesan terapis panggilan langsung melalui WhatsApp resmi.
          </p>
        </div>

        {/* Filter tab interaktif */}
        <div
          role="tablist"
          aria-label="Filter artikel wilayah"
          className="mt-7 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filterOptions.map((option) => {
            const isSelected = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onChangeFilter(option.id)}
                className={`inline-flex h-10 shrink-0 items-center justify-center rounded-xl border px-4 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D] ${
                  isSelected
                    ? 'border-[#14533D] bg-[#14533D] text-white'
                    : 'border-[#DFE7E3] bg-[#F6F8F7] text-[#31453E] hover:border-[#14533D] hover:text-[#14533D]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Daftar artikel terfilter */}
        <div
          className={`mt-6 grid grid-cols-1 gap-5 ${
            filteredRegions.length === 1
              ? 'md:grid-cols-1 lg:max-w-3xl'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredRegions.map((region) => {
            const waHref = buildWhatsappUrl(buildRegionWhatsappMessage(region.id));
            return (
              <article
                key={region.id}
                className="flex flex-col rounded-[20px] border border-[#DFE7E3] bg-[#F6F8F7] p-5 transition-colors hover:border-[#BDD0C7] sm:p-6"
              >
                <div className="flex items-center gap-2 text-xs text-[#4C6058]">
                  <span className="font-semibold text-[#14533D]">
                    {region.name}
                  </span>
                  <span aria-hidden="true" className="text-[#8BA097]">
                    ·
                  </span>
                  <span>{region.readTime}</span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#12201B]">
                  {region.articleTitle}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4C6058]">
                  {region.summary}
                </p>

                <div className="mt-4 border-t border-[#DFE7E3] pt-3.5 text-xs leading-relaxed text-[#4C6058]">
                  <span className="font-semibold text-[#12201B]">Cakupan area: </span>
                  {region.areasCovered.join(', ')}.
                </div>

                <div className="mt-auto flex flex-col gap-2.5 pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onReadArticle(region)}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#C8D5CF] bg-white px-4 text-sm font-semibold text-[#12201B] whitespace-nowrap transition-colors hover:border-[#14533D] hover:text-[#14533D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    <span>Baca Artikel</span>
                    <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#168A47] px-4 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#12743B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>WA {region.shortLabel}</span>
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
