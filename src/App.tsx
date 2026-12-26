import { useEffect, useState } from 'react';
import { ArticleModal } from './components/ArticleModal';
import { ArticlesSection } from './components/ArticlesSection';
import { BookingGuideSection } from './components/BookingGuideSection';
import { BookingModal } from './components/BookingModal';
import { BottomNav } from './components/BottomNav';
import { CoverageSection } from './components/CoverageSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ServicesSection } from './components/ServicesSection';
import type {
  NavTabId,
  RegionArticle,
  RegionFilterId,
  RegionId,
  ServiceId,
  ServiceItem,
} from './types';

export default function App() {
  const [activeNavTab, setActiveNavTab] = useState<NavTabId>('beranda');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeRegionFilter, setActiveRegionFilter] = useState<RegionFilterId>('semua');

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<ServiceId>('body-massage');
  const [bookingRegionId, setBookingRegionId] = useState<RegionId>('jakarta-pusat');

  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<RegionArticle | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowScrollTop(scrollY > 360);

      const artikelEl = document.getElementById('artikel');
      const layananEl = document.getElementById('layanan');
      const offset = scrollY + 200;

      if (artikelEl && offset >= artikelEl.offsetTop) {
        setActiveNavTab('artikel');
      } else if (layananEl && offset >= layananEl.offsetTop) {
        setActiveNavTab('layanan');
      } else {
        setActiveNavTab('beranda');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function openBookingModal(serviceId?: ServiceId, regionId?: RegionId) {
    if (serviceId) setBookingServiceId(serviceId);
    if (regionId) setBookingRegionId(regionId);
    setSelectedService(null);
    setSelectedArticle(null);
    setBookingOpen(true);
  }

  function handleScrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-[#F6F8F7] text-[#12201B]">
      <Header onOpenBooking={() => openBookingModal()} />

      <main>
        <HeroSection onOpenBooking={() => openBookingModal()} />

        <ServicesSection
          onSelectServiceDetail={(service) => setSelectedService(service)}
          onBookService={(service) => openBookingModal(service.id)}
        />

        <CoverageSection
          onReadArticle={(region) => setSelectedArticle(region)}
        />

        <ArticlesSection
          activeFilter={activeRegionFilter}
          onChangeFilter={setActiveRegionFilter}
          onReadArticle={(region) => setSelectedArticle(region)}
        />

        <BookingGuideSection />
      </main>

      <Footer
        onSelectService={(service) => setSelectedService(service)}
        onSelectRegion={(region) => setSelectedArticle(region)}
        onScrollToTop={handleScrollToTop}
      />

      <BottomNav
        activeTab={activeNavTab}
        onNavigate={(tab) => setActiveNavTab(tab)}
      />

      <ScrollToTopButton visible={showScrollTop} onClick={handleScrollToTop} />

      <BookingModal
        isOpen={bookingOpen}
        initialServiceId={bookingServiceId}
        initialRegionId={bookingRegionId}
        onClose={() => setBookingOpen(false)}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(service) => openBookingModal(service.id)}
      />

      <ArticleModal
        region={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onBookRegion={(region) => openBookingModal(bookingServiceId, region.id)}
      />
    </div>
  );
}
