import { ArrowDown } from 'lucide-react';
import { BUSINESS, HERO_HIGHLIGHTS } from '../data/content';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="scroll-mt-20 border-b border-[#DFE7E3] bg-[#F6F8F7] pt-8 pb-12 sm:pt-12 sm:pb-16 md:pt-14 md:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Kolom kiri: Narasi utama dan CTA */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#14533D] sm:text-sm">
              <span>{BUSINESS.hoursLabel}</span>
              <span className="mx-2 text-[#8BA097]" aria-hidden="true">
                ·
              </span>
              <span>{BUSINESS.coverageLabel}</span>
            </p>

            <h1
              className="mt-4 font-display text-[clamp(2.15rem,4.4vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-[#12201B]"
              style={{ textWrap: 'balance' }}
            >
              {BUSINESS.heroTitle}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4C6058] sm:text-[17px]">
              {BUSINESS.heroSubtitle}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-[#168A47] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#12743B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                <span>Booking via WhatsApp</span>
              </button>

              <a
                href="#layanan"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#C8D5CF] bg-white px-6 text-sm font-semibold text-[#12201B] whitespace-nowrap transition-colors hover:border-[#14533D] hover:text-[#14533D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
              >
                <span>Lihat Layanan</span>
                <ArrowDown className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#4C6058]">
              <span>WhatsApp Resmi:</span>
              <span className="font-semibold text-[#12201B] tabular-nums">
                {BUSINESS.whatsappDisplay}
              </span>
              <span aria-hidden="true" className="hidden text-[#8BA097] sm:inline">
                ·
              </span>
              <span className="w-full sm:w-auto">Rumah, Apartemen &amp; Hotel</span>
            </div>
          </div>

          {/* Kolom kanan: Foto utama spa */}
          <div className="lg:col-span-6">
            <SafeImage
              src={BUSINESS.heroImageUrl}
              alt={BUSINESS.heroImageAlt}
              loading="eager"
              fallbackLabel="Yuzhu massage · Layanan Pijat 24 Jam"
              containerClassName="aspect-[16/10] w-full rounded-[22px] border border-[#DFE7E3] lg:aspect-auto lg:h-full lg:min-h-[420px]"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Baris penuh 4 kartu ringkasan keunggulan */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item, index) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#DFE7E3] bg-white p-5"
            >
              <span className="text-xs font-medium text-[#14533D] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-[#12201B]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4C6058]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
