import { useEffect, useState } from 'react';
import {
  ARRIVAL_TIMES,
  BUSINESS,
  LOCATION_TYPES,
  REGIONS,
  SERVICES,
} from '../data/content';
import type {
  ArrivalTime,
  BookingFormState,
  LocationType,
  RegionId,
  ServiceId,
} from '../types';
import { buildBookingMessage, buildWhatsappUrl } from '../utils/whatsapp';
import { SheetModal } from './SheetModal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingModalProps {
  isOpen: boolean;
  initialServiceId: ServiceId;
  initialRegionId: RegionId;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialServiceId,
  initialRegionId,
  onClose,
}: BookingModalProps) {
  const [form, setForm] = useState<BookingFormState>({
    serviceId: initialServiceId,
    regionId: initialRegionId,
    locationType: 'Rumah',
    arrivalTime: 'Secepatnya',
    customScheduleNote: '',
    customerName: '',
    addressLandmark: '',
  });

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        serviceId: initialServiceId,
        regionId: initialRegionId,
      }));
    }
  }, [isOpen, initialServiceId, initialRegionId]);

  const previewMessage = buildBookingMessage(form);
  const waHref = buildWhatsappUrl(previewMessage);

  return (
    <SheetModal
      isOpen={isOpen}
      onClose={onClose}
      title="Booking Terapis via WhatsApp"
      subtitle={`Terhubung langsung ke ${BUSINESS.whatsappDisplay} · ${BUSINESS.hoursLabel}`}
      maxWidthClass="md:max-w-2xl"
      footer={
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#4C6058]">
            Anda akan diarahkan ke WhatsApp resmi dengan format pesan di atas.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#12743B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
            <span>Kirim ke WhatsApp</span>
          </a>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="booking-service"
              className="block text-sm font-semibold text-[#12201B]"
            >
              Pilih Layanan
            </label>
            <select
              id="booking-service"
              value={form.serviceId}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  serviceId: event.target.value as ServiceId,
                }))
              }
              className="mt-1 h-11 w-full rounded-xl border border-[#C8D5CF] bg-white px-3.5 text-sm text-[#12201B] focus:border-[#14533D] focus:outline-2 focus:outline-offset-0 focus:outline-[#14533D]/25"
            >
              {SERVICES.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="booking-region"
              className="block text-sm font-semibold text-[#12201B]"
            >
              Pilih Wilayah
            </label>
            <select
              id="booking-region"
              value={form.regionId}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  regionId: event.target.value as RegionId,
                }))
              }
              className="mt-1 h-11 w-full rounded-xl border border-[#C8D5CF] bg-white px-3.5 text-sm text-[#12201B] focus:border-[#14533D] focus:outline-2 focus:outline-offset-0 focus:outline-[#14533D]/25"
            >
              {REGIONS.map((region) => (
                <option key={region.id} value={region.id}>
                  {region.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-[#12201B]">
            Jenis Lokasi
          </legend>
          <div className="mt-1.5 grid grid-cols-3 gap-2">
            {LOCATION_TYPES.map((type: LocationType) => {
              const active = form.locationType === type;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setForm((prev) => ({ ...prev, locationType: type }))
                  }
                  className={`h-10 rounded-xl border px-3 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D] ${
                    active
                      ? 'border-[#14533D] bg-[#14533D] text-white'
                      : 'border-[#DFE7E3] bg-[#F6F8F7] text-[#31453E] hover:border-[#14533D]'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold text-[#12201B]">
            Waktu Kedatangan
          </legend>
          <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ARRIVAL_TIMES.map((time: ArrivalTime) => {
              const active = form.arrivalTime === time;
              return (
                <button
                  key={time}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setForm((prev) => ({ ...prev, arrivalTime: time }))
                  }
                  className={`h-10 rounded-xl border px-3 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D] ${
                    active
                      ? 'border-[#14533D] bg-[#14533D] text-white'
                      : 'border-[#DFE7E3] bg-[#F6F8F7] text-[#31453E] hover:border-[#14533D]'
                  }`}
                >
                  {time}
                </button>
              );
            })}
          </div>

          {form.arrivalTime === 'Jadwal Khusus' ? (
            <div className="mt-2.5">
              <label
                htmlFor="booking-custom-time"
                className="block text-xs font-medium text-[#4C6058]"
              >
                Catatan tanggal &amp; jam pilihan (opsional)
              </label>
              <input
                id="booking-custom-time"
                type="text"
                value={form.customScheduleNote}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    customScheduleNote: event.target.value,
                  }))
                }
                placeholder="Contoh: Besok malam pukul 21.00 WIB"
                className="mt-1 h-10 w-full rounded-xl border border-[#C8D5CF] bg-white px-3.5 text-sm text-[#12201B] placeholder:text-[#7E928A] focus:border-[#14533D] focus:outline-2 focus:outline-offset-0 focus:outline-[#14533D]/25"
              />
            </div>
          ) : null}
        </fieldset>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="booking-name"
              className="block text-sm font-semibold text-[#12201B]"
            >
              Nama <span className="font-normal text-[#61756D]">(opsional)</span>
            </label>
            <input
              id="booking-name"
              type="text"
              value={form.customerName}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  customerName: event.target.value,
                }))
              }
              placeholder="Nama panggilan Anda"
              className="mt-1 h-10 w-full rounded-xl border border-[#C8D5CF] bg-white px-3.5 text-sm text-[#12201B] placeholder:text-[#7E928A] focus:border-[#14533D] focus:outline-2 focus:outline-offset-0 focus:outline-[#14533D]/25"
            />
          </div>

          <div>
            <label
              htmlFor="booking-landmark"
              className="block text-sm font-semibold text-[#12201B]"
            >
              Patokan Alamat{' '}
              <span className="font-normal text-[#61756D]">(opsional)</span>
            </label>
            <input
              id="booking-landmark"
              type="text"
              value={form.addressLandmark}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  addressLandmark: event.target.value,
                }))
              }
              placeholder="Misal: Nama apartemen atau hotel"
              className="mt-1 h-10 w-full rounded-xl border border-[#C8D5CF] bg-white px-3.5 text-sm text-[#12201B] placeholder:text-[#7E928A] focus:border-[#14533D] focus:outline-2 focus:outline-offset-0 focus:outline-[#14533D]/25"
            />
          </div>
        </div>

        {/* Pratinjau pesan otomatis */}
        <div className="rounded-2xl border border-[#DFE7E3] bg-[#F6F8F7] px-4 py-3">
          <p className="text-xs font-semibold text-[#14533D]">
            Pratinjau Pesan WhatsApp
          </p>
          <pre
            data-testid="booking-message-preview"
            className="mt-1.5 whitespace-pre-wrap font-sans text-[13px] leading-snug text-[#12201B]"
          >
            {previewMessage}
          </pre>
        </div>
      </div>
    </SheetModal>
  );
}
