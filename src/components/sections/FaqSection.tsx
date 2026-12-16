"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const faqs: Record<string, { q: string; a: string }[]> = {
  tr: [
    { q: "Check-in saati nedir?", a: "Odalarımız saat 14:00'dan itibaren hazırdır. Erken check-in talepleri müsaitlik durumuna göre karşılanmaktadır." },
    { q: "Check-out saati nedir?", a: "Check-out saatimiz 12:00'dir. Geç check-out için önceden resepsiyonumuzu bilgilendirmenizi öneririz." },
    { q: "Ücretsiz otopark var mı?", a: "Evet, misafirlerimize ücretsiz kapalı otopark hizmeti sunulmaktadır." },
    { q: "Kahvaltı fiyata dahil mi?", a: "Açık büfe kahvaltı seçeneği mevcuttur; rezervasyon tipinize göre değişiklik gösterebilir. Detay için rezervasyon sırasında belirtmenizi öneririz." },
    { q: "Wi-Fi ücretsiz mi?", a: "Evet, tüm odalarda ve ortak alanlarda ücretsiz yüksek hızlı fiber internet mevcuttur." },
    { q: "Evcil hayvan kabul ediliyor mu?", a: "Üzgünüz, evcil dostlarınızı ağırlayamamaktayız." },
    { q: "Havalimanı transferi yapılıyor mu?", a: "Evet, ilave ücret karşılığında havalimanı transfer hizmeti düzenlenebilmektedir. Rezervasyon öncesinde bizimle iletişime geçmenizi öneririz." },
    { q: "Toplantı ve seminer imkânı var mı?", a: "Evet, 40 kişilik tam donanımlı toplantı ve seminer salonumuz mevcuttur. Detaylı bilgi için kurumsal sayfamızı ziyaret edebilirsiniz." },
  ],
  en: [
    { q: "What is the check-in time?", a: "Rooms are available from 14:00 onwards. Early check-in requests are subject to availability." },
    { q: "What is the check-out time?", a: "Check-out time is 12:00. For late check-out, please inform our reception in advance." },
    { q: "Is free parking available?", a: "Yes, free covered parking is available for all our guests." },
    { q: "Is breakfast included?", a: "Open buffet breakfast is available; it may vary depending on your reservation type. We recommend specifying your preference during booking." },
    { q: "Is Wi-Fi free?", a: "Yes, free high-speed fiber internet is available in all rooms and common areas." },
    { q: "Are pets allowed?", a: "Unfortunately, we are unable to accommodate pets." },
    { q: "Is airport transfer available?", a: "Yes, airport transfer can be arranged for an additional fee. We recommend contacting us before your reservation." },
    { q: "Is there a meeting room?", a: "Yes, we have a fully equipped 40-person meeting and seminar room. Visit our corporate page for more details." },
  ],
  de: [
    { q: "Wann ist der Check-in?", a: "Die Zimmer stehen ab 14:00 Uhr zur Verfügung. Frühzeitiger Check-in ist je nach Verfügbarkeit möglich." },
    { q: "Wann ist der Check-out?", a: "Der Check-out ist bis 12:00 Uhr möglich. Für einen späten Check-out bitten wir Sie, uns im Voraus zu informieren." },
    { q: "Gibt es kostenloses Parken?", a: "Ja, kostenlose überdachte Parkplätze stehen unseren Gästen zur Verfügung." },
    { q: "Ist das Frühstück inklusive?", a: "Ein Frühstücksbuffet ist verfügbar; dies kann je nach Reservierungsart variieren. Wir empfehlen, dies bei der Buchung anzugeben." },
    { q: "Ist WLAN kostenlos?", a: "Ja, in allen Zimmern und Gemeinschaftsbereichen steht kostenloses Hochgeschwindigkeits-WLAN zur Verfügung." },
    { q: "Sind Haustiere erlaubt?", a: "Leider können wir keine Haustiere in unserem Hotel empfangen." },
    { q: "Gibt es einen Flughafentransfer?", a: "Ja, ein Flughafentransfer kann gegen Aufpreis organisiert werden. Wir empfehlen, uns vor Ihrer Buchung zu kontaktieren." },
    { q: "Gibt es einen Konferenzraum?", a: "Ja, wir verfügen über einen voll ausgestatteten Konferenz- und Seminarraum für 40 Personen. Weitere Details finden Sie auf unserer Firmenseite." },
  ],
};

const labels: Record<string, string> = {
  tr: "Sık Sorulan Sorular",
  en: "Frequently Asked Questions",
  de: "Häufig gestellte Fragen",
};

const sublabels: Record<string, string> = {
  tr: "Merak Ettikleriniz",
  en: "What You Want to Know",
  de: "Was Sie wissen möchten",
};

export default function FaqSection({ lang }: { lang: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const items = faqs[lang] ?? faqs.tr;

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-[900px] mx-auto px-8">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="text-xs font-semibold tracking-[4px] uppercase text-accent mb-4 block">
              {sublabels[lang] ?? sublabels.tr}
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl lg:text-4xl font-semibold text-primary">
              {labels[lang] ?? labels.tr}
            </h2>
          </div>
        </ScrollReveal>
        <div className="space-y-3">
          {items.map((item, i) => (
            <ScrollReveal key={i} delay={i * 40}>
              <div className="bg-white">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-7 py-5 text-left gap-4 cursor-pointer"
                >
                  <span className="font-semibold text-sm text-primary leading-6">{item.q}</span>
                  <span className="flex-shrink-0 text-accent">
                    {open === i ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {open === i && (
                  <div className="px-7 pb-5 text-sm text-text-light leading-7 border-t border-cream">
                    {item.a}
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
