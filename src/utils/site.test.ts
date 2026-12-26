import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BOOKING_STEPS,
  BUSINESS,
  HERO_HIGHLIGHTS,
  REGIONS,
  SERVICES,
  TRUST_PILLARS,
} from '../data/content';
import {
  buildBookingMessage,
  buildGeneralWhatsappMessage,
  buildRegionWhatsappMessage,
  buildServiceWhatsappMessage,
  buildWhatsappUrl,
  filterRegionsById,
  findForbiddenPriceTerms,
  normalizeWhatsappNumber,
} from './whatsapp';

test('normalisasi nomor WhatsApp resmi ke format internasional 62', () => {
  assert.equal(normalizeWhatsappNumber('081401610376'), '6281401610376');
  assert.equal(normalizeWhatsappNumber('+62 814-0161-0376'), '6281401610376');
  assert.equal(normalizeWhatsappNumber('6281401610376'), '6281401610376');
  assert.equal(normalizeWhatsappNumber('81401610376'), '6281401610376');
  assert.equal(normalizeWhatsappNumber(''), '6281401610376');
});

test('format URL wa.me ter-encode rapi dan memuat nomor resmi', () => {
  const message = buildBookingMessage({
    serviceId: 'body-massage-scrub',
    regionId: 'jakarta-selatan',
    locationType: 'Apartemen',
    arrivalTime: 'Malam Ini',
    customScheduleNote: '',
    customerName: 'Raka',
    addressLandmark: 'Dekat Stasiun MRT Senayan',
  });

  const url = buildWhatsappUrl(message);
  assert.ok(url.startsWith('https://wa.me/6281401610376?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), message);
  assert.ok(message.includes('Body Massage Scrub'));
  assert.ok(message.includes('Jakarta Selatan'));
  assert.ok(message.includes('Apartemen'));
  assert.ok(message.includes('Malam Ini'));
  assert.ok(message.includes('Nama: Raka'));
  assert.ok(message.includes('Patokan Alamat: Dekat Stasiun MRT Senayan'));
});

test('pesan Jadwal Khusus menyertakan catatan jadwal pilihan saat diisi', () => {
  const message = buildBookingMessage({
    serviceId: 'massage-vitality',
    regionId: 'jakarta-pusat',
    locationType: 'Hotel',
    arrivalTime: 'Jadwal Khusus',
    customScheduleNote: 'Sabtu pukul 21.00 WIB',
    customerName: '',
    addressLandmark: '',
  });

  assert.ok(message.includes('Jadwal Khusus (Sabtu pukul 21.00 WIB)'));
  assert.ok(!message.includes('Nama:'));
  assert.ok(!message.includes('Patokan Alamat:'));
});

test('filter wilayah bekerja untuk tab Semua Wilayah dan tiap wilayah', () => {
  assert.equal(filterRegionsById(REGIONS, 'semua').length, 5);
  for (const region of REGIONS) {
    const filtered = filterRegionsById(REGIONS, region.id);
    assert.equal(filtered.length, 1);
    assert.equal(filtered[0].id, region.id);
  }
});

test('seluruh file gambar yang direferensikan dan og-hero tersedia di disk', () => {
  const projectRoot = process.cwd();
  const assetPaths = [
    BUSINESS.heroImageUrl,
    ...SERVICES.map((service) => service.imageUrl),
  ];

  for (const relativeUrl of assetPaths) {
    const cleanPath = relativeUrl.replace(/^\.\//, '');
    const fullPath = path.resolve(projectRoot, cleanPath);
    assert.ok(fs.existsSync(fullPath), `File gambar tidak ditemukan: ${cleanPath}`);
  }

  assert.ok(fs.existsSync(path.resolve(projectRoot, 'public/og-hero.jpg')));
  assert.ok(fs.existsSync(path.resolve(projectRoot, 'public/CNAME')));
  assert.ok(fs.existsSync(path.resolve(projectRoot, 'CNAME')));
  assert.equal(
    fs.readFileSync(path.resolve(projectRoot, 'public/CNAME'), 'utf8').trim(),
    BUSINESS.domain,
  );
  assert.equal(
    fs.readFileSync(path.resolve(projectRoot, 'CNAME'), 'utf8').trim(),
    BUSINESS.domain,
  );
});

test('tidak ada kata atau nominal harga di seluruh konten dan pesan otomatis WhatsApp', () => {
  const textsToCheck: string[] = [
    BUSINESS.name,
    BUSINESS.headerName,
    BUSINESS.hoursLabel,
    BUSINESS.coverageLabel,
    BUSINESS.heroTitle,
    BUSINESS.heroSubtitle,
    BUSINESS.footerSummary,
    ...HERO_HIGHLIGHTS.flatMap((h) => [h.title, h.description]),
    ...SERVICES.flatMap((s) => [
      s.name,
      s.tagline,
      s.shortDescription,
      s.fullDescription,
      ...s.benefits,
      ...s.sessionFlow,
      ...s.suitableFor,
    ]),
    ...REGIONS.flatMap((r) => [
      r.name,
      r.headline,
      r.summary,
      r.articleTitle,
      ...r.areasCovered,
      ...r.articleParagraphs,
      ...r.serviceHighlights,
    ]),
    ...BOOKING_STEPS.flatMap((b) => [b.title, b.description]),
    ...TRUST_PILLARS.flatMap((t) => [t.title, t.description]),
    buildGeneralWhatsappMessage(),
    ...SERVICES.map((s) => buildServiceWhatsappMessage(s.id)),
    ...REGIONS.map((r) => buildRegionWhatsappMessage(r.id)),
    buildBookingMessage({
      serviceId: 'body-massage',
      regionId: 'jakarta-barat',
      locationType: 'Rumah',
      arrivalTime: 'Secepatnya',
      customScheduleNote: '',
      customerName: '',
      addressLandmark: '',
    }),
  ];

  for (const text of textsToCheck) {
    const violations = findForbiddenPriceTerms(text);
    assert.deepEqual(
      violations,
      [],
      `Ditemukan istilah/nominal harga terlarang (${violations.join(', ')}) pada teks: "${text}"`,
    );
  }
});
