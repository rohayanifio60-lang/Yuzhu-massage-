export type ServiceId =
  | 'body-massage'
  | 'body-massage-scrub'
  | 'massage-vitality'
  | 'massage-body-to-body';

export type RegionId =
  | 'jakarta-pusat'
  | 'jakarta-selatan'
  | 'jakarta-timur'
  | 'jakarta-utara'
  | 'jakarta-barat';

export type RegionFilterId = 'semua' | RegionId;

export type LocationType = 'Rumah' | 'Apartemen' | 'Hotel';

export type ArrivalTime = 'Secepatnya' | 'Malam Ini' | 'Besok' | 'Jadwal Khusus';

export type NavTabId = 'beranda' | 'layanan' | 'artikel';

export interface ServiceItem {
  id: ServiceId;
  order: string;
  name: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  imageAlt: string;
  benefits: string[];
  sessionFlow: string[];
  suitableFor: string[];
}

export interface RegionArticle {
  id: RegionId;
  name: string;
  shortLabel: string;
  headline: string;
  summary: string;
  areasCovered: string[];
  readTime: string;
  articleTitle: string;
  articleParagraphs: string[];
  serviceHighlights: string[];
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
}

export interface BookingStep {
  number: string;
  title: string;
  description: string;
}

export interface TrustPillar {
  title: string;
  description: string;
}

export interface BookingFormState {
  serviceId: ServiceId;
  regionId: RegionId;
  locationType: LocationType;
  arrivalTime: ArrivalTime;
  customScheduleNote: string;
  customerName: string;
  addressLandmark: string;
}
