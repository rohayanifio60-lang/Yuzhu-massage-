import { BUSINESS, REGIONS, SERVICES } from '../data/content';
import type {
  BookingFormState,
  RegionArticle,
  RegionFilterId,
  RegionId,
  ServiceId,
} from '../types';

export function normalizeWhatsappNumber(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  if (!digits) {
    return BUSINESS.whatsappInternational;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('8')) {
    return `62${digits}`;
  }
  return digits;
}

export function buildWhatsappUrl(message: string, rawNumber: string = BUSINESS.whatsappDisplay): string {
  const normalized = normalizeWhatsappNumber(rawNumber);
  const trimmed = message.trim();
  if (!trimmed) {
    return `https://wa.me/${normalized}`;
  }
  return `https://wa.me/${normalized}?text=${encodeURIComponent(trimmed)}`;
}

export function buildGeneralWhatsappMessage(): string {
  return [
    `Halo admin ${BUSINESS.name},`,
    'Saya ingin menanyakan informasi layanan dan ketersediaan jadwal terapis 24 jam di wilayah Jakarta.',
    'Terima kasih.',
  ].join('\n');
}

export function buildServiceWhatsappMessage(serviceId: ServiceId): string {
  const service = SERVICES.find((item) => item.id === serviceId);
  const serviceName = service ? service.name : 'layanan pijat';
  return [
    `Halo admin ${BUSINESS.name},`,
    `Saya ingin booking layanan ${serviceName}.`,
    'Mohon info ketersediaan terapis dan jadwal terdekatnya. Terima kasih.',
  ].join('\n');
}

export function buildRegionWhatsappMessage(regionId: RegionId): string {
  const region = REGIONS.find((item) => item.id === regionId);
  const regionName = region ? region.name : 'Jakarta';
  return [
    `Halo admin ${BUSINESS.name},`,
    `Saya ingin booking terapis panggilan untuk area ${regionName}.`,
    'Mohon informasi ketersediaan jadwal saat ini. Terima kasih.',
  ].join('\n');
}

export function buildBookingMessage(form: BookingFormState): string {
  const service = SERVICES.find((item) => item.id === form.serviceId);
  const region = REGIONS.find((item) => item.id === form.regionId);

  const lines: string[] = [
    `Halo admin ${BUSINESS.name},`,
    'Saya ingin melakukan pemesanan terapis panggilan dengan detail berikut:',
    '',
    `Layanan: ${service ? service.name : '-'}`,
    `Wilayah: ${region ? region.name : '-'}`,
    `Jenis Lokasi: ${form.locationType}`,
    `Waktu Kedatangan: ${
      form.arrivalTime === 'Jadwal Khusus' && form.customScheduleNote.trim()
        ? `Jadwal Khusus (${form.customScheduleNote.trim()})`
        : form.arrivalTime
    }`,
  ];

  if (form.customerName.trim()) {
    lines.push(`Nama: ${form.customerName.trim()}`);
  }
  if (form.addressLandmark.trim()) {
    lines.push(`Patokan Alamat: ${form.addressLandmark.trim()}`);
  }

  lines.push('');
  lines.push('Mohon konfirmasi ketersediaan terapis dan estimasi waktu tiba. Terima kasih.');

  return lines.join('\n');
}

export function filterRegionsById(
  regions: RegionArticle[],
  filterId: RegionFilterId,
): RegionArticle[] {
  if (filterId === 'semua') {
    return regions;
  }
  return regions.filter((region) => region.id === filterId);
}

const FORBIDDEN_PRICE_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: 'kata harga', regex: /\bharga\b/i },
  { label: 'kata tarif', regex: /\btarif\b/i },
  { label: 'kata biaya', regex: /\bbiaya\b/i },
  { label: 'kata ongkos', regex: /\bongkos\b/i },
  { label: 'kata rupiah', regex: /\brupiah\b/i },
  { label: 'kata idr', regex: /\bidr\b/i },
  { label: 'singkatan rp', regex: /\brp\.?\s*\d*/i },
  { label: 'nominal ribu/rb', regex: /\b\d+\s*(ribu|rb)\b/i },
  { label: 'nominal juta/jt', regex: /\b\d+\s*(juta|jt)\b/i },
  { label: 'nominal k', regex: /\b\d+\s*k\b/i },
  { label: 'kata diskon/murah/promo', regex: /\b(diskon|promo|murah|termurah|pricelist|rate\s*card)\b/i },
];

export function findForbiddenPriceTerms(text: string): string[] {
  const matches: string[] = [];
  for (const rule of FORBIDDEN_PRICE_PATTERNS) {
    if (rule.regex.test(text)) {
      matches.push(rule.label);
    }
  }
  return matches;
}
