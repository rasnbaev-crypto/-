import { useState } from 'react';
import { ChevronDown, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  getWhatsAppUrl,
  INSTAGRAM_URL,
  STORE_ADDRESS,
  STORE_PHONE_DISPLAY,
} from '../config/storeConfig';
import { TranslationDictionary } from '../data/translations';
import { Language } from '../types/store';

interface InfoAndFaqSectionProps {
  lang: Language;
  t: TranslationDictionary;
}

const CRAFT_COPY: Record<
  Language,
  { kicker: string; title: string; body: string; caption: string }
> = {
  ky: {
    kicker: 'Сапат философиясы',
    title: 'Табигый материалдар жана ар бир кадамдагы жеңилдик',
    body: 'Биздин ар бир жуп бут кийим күнүмдүк шаар жашоосуна ылайыкталып тандалат: дем алма табигый булгаары, ийкемдүү таман жана узак жүрүштө чарчатпаган анатомиялык калып.',
    caption: 'Steppe Suede Chelsea · Күзгү-жазгы коллекция',
  },
  ru: {
    kicker: 'Философия качества',
    title: 'Натуральные материалы и лёгкость в каждом шаге',
    body: 'Каждая пара в коллекции подбирается для ритма современного города: дышащая натуральная кожа, гибкая амортизирующая подошва и анатомическая колодка для комфорта с утра до вечера.',
    caption: 'Steppe Suede Chelsea · Коллекция сезона',
  },
};

export function InfoAndFaqSection({ lang, t }: InfoAndFaqSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const whatsappChatUrl = getWhatsAppUrl(t.whatsappTemplates.greeting);
  const craft = CRAFT_COPY[lang];

  return (
    <div className="border-t border-[#E4DFD6] bg-white">
      {/* Editorial Craftsmanship Band */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 border-b border-[#E4DFD6] pb-14 lg:grid-cols-12 lg:gap-12">
          <div className="overflow-hidden rounded-2xl border border-[#E4DFD6] bg-[#EFECE6] lg:col-span-5">
            <img
              src="/src/assets/images/shoe_women_boot_1796265082359.jpg"
              alt={craft.caption}
              referrerPolicy="no-referrer"
              className="aspect-[4/3] h-full w-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-7 lg:pl-4">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#8C5A3C]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wide text-[#8C5A3C]">
                {craft.kicker}
              </span>
            </div>
            <h2 className="font-serif-display text-balance mt-3 text-2xl font-semibold leading-snug text-[#181615] sm:text-3xl">
              {craft.title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5E5850] sm:text-base">
              {craft.body}
            </p>
            <p className="mt-4 text-xs font-medium text-[#867E75]">{craft.caption}</p>
          </div>
        </div>

        {/* Delivery, Returns & Contact 3-Column Section */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
          {/* Delivery */}
          <div id="delivery" className="scroll-mt-24 border-t border-[#181615] pt-5">
            <h2 className="font-serif-display text-2xl font-semibold text-[#181615]">
              {t.info.deliveryTitle}
            </h2>
            <dl className="mt-5 space-y-4">
              {t.info.deliveryItems.map((item) => (
                <div key={item.label}>
                  <dt className="text-sm font-semibold text-[#181615]">{item.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#5E5850]">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Returns */}
          <div id="returns" className="scroll-mt-24 border-t border-[#181615] pt-5">
            <h2 className="font-serif-display text-2xl font-semibold text-[#181615]">
              {t.info.returnsTitle}
            </h2>
            <dl className="mt-5 space-y-4">
              {t.info.returnsItems.map((item) => (
                <div key={item.label}>
                  <dt className="text-sm font-semibold text-[#181615]">{item.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#5E5850]">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Contact */}
          <div id="contact" className="scroll-mt-24 border-t border-[#181615] pt-5">
            <h2 className="font-serif-display text-2xl font-semibold text-[#181615]">
              {t.info.contactTitle}
            </h2>
            <div className="mt-5 space-y-4 text-sm text-[#5E5850]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8C5A3C]" strokeWidth={1.75} />
                <div>
                  <p className="font-semibold text-[#181615]">{t.info.contactAddressLabel}</p>
                  <p className="mt-0.5 leading-relaxed">{STORE_ADDRESS[lang]}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8C5A3C]" strokeWidth={1.75} />
                <div>
                  <p className="font-semibold text-[#181615]">{t.info.contactPhoneLabel}</p>
                  <p className="tabular-nums mt-0.5">{STORE_PHONE_DISPLAY}</p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row lg:flex-col">
                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1F6442] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#185034]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.info.contactWhatsappButton}</span>
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E4DFD6] bg-[#F7F5F2] px-4 py-2.5 text-sm font-semibold text-[#181615] transition-colors hover:border-[#8C5A3C]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>{t.info.contactInstagramButton}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="scroll-mt-24 border-t border-[#E4DFD6] bg-[#F7F5F2] py-14 lg:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-serif-display text-3xl font-semibold tracking-[-0.01em] text-[#181615] sm:text-4xl">
              {t.faq.title}
            </h2>
            <p className="mt-2 text-sm text-[#5E5850] sm:text-base">{t.faq.subtitle}</p>
          </div>

          <div className="mt-8 divide-y divide-[#E4DFD6] border-y border-[#E4DFD6]">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-[#181615] transition-colors hover:text-[#8C5A3C] sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#8C5A3C] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-[#5E5850]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
