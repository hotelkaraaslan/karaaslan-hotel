import { notFound } from "next/navigation";
import { getDictionary, hasLocale, type Locale } from "@/dictionaries";
import HeroSlider from "@/components/sections/HeroSlider";
import BookingBar from "@/components/sections/BookingBar";
import AboutSection from "@/components/sections/AboutSection";
import RoomsSection from "@/components/sections/RoomsSection";
import VenuesSection from "@/components/sections/VenuesSection";
import GallerySection from "@/components/sections/GallerySection";
import KusadasiSection from "@/components/sections/KusadasiSection";
import ReservationCTA from "@/components/sections/ReservationCTA";
import CorporateSection from "@/components/sections/CorporateSection";
import FaqSection from "@/components/sections/FaqSection";
import { getSliders, getRooms, getVenues, getGallery, getPlaces, getSettings, getPageMeta } from "@/lib/queries";
import { getReservationUrl } from "@/lib/types";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang as Locale);
  return getPageMeta('home', lang, { title: dict.meta.homeTitle, description: dict.meta.homeDesc });
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang as Locale);

  const [sliders, rooms, venues, gallery, places, settings] = await Promise.all([
    getSliders(), getRooms(), getVenues(), getGallery(), getPlaces(), getSettings(),
  ]);

  const resUrl = getReservationUrl(settings.reservation_url, lang);

  const hotelSchema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "name": "Hotel By Karaaslan Inn",
    "url": "https://www.karaaslanhotels.com",
    "telephone": settings.phone,
    "email": settings.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": settings.address,
      "addressLocality": "Kuşadası",
      "addressRegion": "Aydın",
      "addressCountry": "TR",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 37.8664217,
      "longitude": 27.2638961,
    },
    "starRating": { "@type": "Rating", "ratingValue": "4" },
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "Ücretsiz Wi-Fi", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Ücretsiz Otopark", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Açık Büfe Kahvaltı", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Toplantı Salonu", "value": true },
    ],
    "checkinTime": "14:00",
    "checkoutTime": "12:00",
    "petsAllowed": false,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Check-in saati nedir?", "acceptedAnswer": { "@type": "Answer", "text": "Odalarımız saat 14:00'dan itibaren hazırdır." } },
      { "@type": "Question", "name": "Check-out saati nedir?", "acceptedAnswer": { "@type": "Answer", "text": "Check-out saatimiz 12:00'dir." } },
      { "@type": "Question", "name": "Ücretsiz otopark var mı?", "acceptedAnswer": { "@type": "Answer", "text": "Evet, misafirlerimize ücretsiz kapalı otopark hizmeti sunulmaktadır." } },
      { "@type": "Question", "name": "Wi-Fi ücretsiz mi?", "acceptedAnswer": { "@type": "Answer", "text": "Evet, tüm odalarda ve ortak alanlarda ücretsiz yüksek hızlı fiber internet mevcuttur." } },
      { "@type": "Question", "name": "Evcil hayvan kabul ediliyor mu?", "acceptedAnswer": { "@type": "Answer", "text": "Üzgünüz, evcil dostlarınızı ağırlayamamaktayız." } },
      { "@type": "Question", "name": "Havalimanı transferi yapılıyor mu?", "acceptedAnswer": { "@type": "Answer", "text": "Evet, ilave ücret karşılığında havalimanı transfer hizmeti düzenlenebilmektedir." } },
      { "@type": "Question", "name": "Toplantı salonu var mı?", "acceptedAnswer": { "@type": "Answer", "text": "Evet, 40 kişilik tam donanımlı toplantı ve seminer salonumuz mevcuttur." } },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HeroSlider sliders={sliders} reservationUrl={resUrl} dict={dict.hero} lang={lang} phone={settings.phone} />
      <BookingBar reservationUrl={resUrl} dict={dict.booking} />
      <AboutSection settings={settings} dict={dict.about} lang={lang} />
      <RoomsSection rooms={rooms} dict={dict.rooms} lang={lang} />
      <CorporateSection lang={lang} />
      <VenuesSection venues={venues} dict={dict.venues} lang={lang} />
      <GallerySection images={gallery} dict={dict.gallery} lang={lang} />
      <KusadasiSection places={places} settings={settings} dict={dict.kusadasi} lang={lang} />
      <FaqSection lang={lang} />
      <ReservationCTA reservationUrl={resUrl} dict={dict.reservation} />
    </main>
  );
}
