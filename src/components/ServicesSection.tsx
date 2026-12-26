import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import type { ServiceItem } from '../types';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServicesSectionProps {
  onSelectServiceDetail: (service: ServiceItem) => void;
  onBookService: (service: ServiceItem) => void;
}

export function ServicesSection({
  onSelectServiceDetail,
  onBookService,
}: ServicesSectionProps) {
  return (
    <section
      id="layanan"
      className="scroll-mt-20 bg-[#F6F8F7] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#14533D] sm:text-sm">
            Menu Perawatan Yuzhu massage
          </p>
          <h2
            className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-tight text-[#12201B]"
            style={{ textWrap: 'balance' }}
          >
            Pilihan layanan pijat untuk kenyamanan tubuh Anda
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4C6058]">
            Setiap sesi ditangani dengan tenang langsung di ruang pribadi Anda. Pilih detail layanan atau konfirmasi jadwal melalui WhatsApp resmi.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-[#DFE7E3] bg-white transition-colors hover:border-[#BDD0C7]"
            >
              <SafeImage
                src={service.imageUrl}
                alt={service.imageAlt}
                fallbackLabel={service.name}
                containerClassName="aspect-[4/3] w-full border-b border-[#DFE7E3]"
                className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                  service.id === 'body-massage' ? 'object-top' : 'object-center'
                }`}
              />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-xs font-medium text-[#14533D] tabular-nums">
                  {service.order} · Layanan Panggilan 24 Jam
                </p>

                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#12201B]">
                  {service.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#4C6058] sm:text-[15px]">
                  {service.shortDescription}
                </p>

                <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => onBookService(service)}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-4 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#12743B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Booking via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectServiceDetail(service)}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#C8D5CF] bg-white px-4 text-sm font-semibold text-[#12201B] whitespace-nowrap transition-colors hover:border-[#14533D] hover:text-[#14533D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
                  >
                    <span>Detail Layanan</span>
                    <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
