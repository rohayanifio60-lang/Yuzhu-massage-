import type { ServiceItem } from '../types';
import { SafeImage } from './SafeImage';
import { SheetModal } from './SheetModal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (service: ServiceItem) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onBookService,
}: ServiceDetailModalProps) {
  return (
    <SheetModal
      isOpen={service !== null}
      onClose={onClose}
      title={service ? service.name : 'Detail Layanan'}
      subtitle={service ? service.tagline : undefined}
      maxWidthClass="md:max-w-2xl"
      footer={
        service ? (
          <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#C8D5CF] bg-white px-5 text-sm font-semibold text-[#12201B] transition-colors hover:border-[#14533D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => onBookService(service)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#12743B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Booking via WhatsApp</span>
            </button>
          </div>
        ) : undefined
      }
    >
      {service ? (
        <div className="space-y-6">
          <SafeImage
            src={service.imageUrl}
            alt={service.imageAlt}
            fallbackLabel={service.name}
            containerClassName="aspect-[16/10] w-full rounded-2xl border border-[#DFE7E3]"
            className={`h-full w-full object-cover ${
              service.id === 'body-massage' ? 'object-top' : 'object-center'
            }`}
          />

          <p className="text-sm leading-relaxed text-[#31453E] sm:text-[15px]">
            {service.fullDescription}
          </p>

          <div className="space-y-5 border-t border-[#DFE7E3] pt-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#12201B]">
                Manfaat Utama
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#4C6058]">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14533D]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#12201B]">
                Alur Sesi
              </h3>
              <ol className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#4C6058]">
                {service.sessionFlow.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="font-semibold text-[#14533D] tabular-nums">
                      {index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#12201B]">
                Cocok Untuk
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#4C6058]">
                {service.suitableFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14533D]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </SheetModal>
  );
}
