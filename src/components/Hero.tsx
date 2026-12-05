import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, STORE_NAME } from '../config/storeConfig';
import { TranslationDictionary } from '../data/translations';
import { IzimBrandMark } from './IzimBrandMark';

interface HeroProps {
  t: TranslationDictionary;
}

export function Hero({ t }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const whatsappChatUrl = getWhatsAppUrl(t.whatsappTemplates.greeting);

  return (
    <section id="top" className="border-b border-[#E4DFD6] bg-[#F7F5F2]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-5 lg:py-2"
          >
            <IzimBrandMark variant="hero" />

            <p className="mt-4 text-xs font-medium tracking-wide text-[#8C5A3C] sm:text-sm">
              {t.hero.kicker}
            </p>

            <p
              className="font-serif-display text-balance mt-4 font-semibold tracking-[-0.01em] text-[#181615]"
              style={{ fontSize: 'clamp(1.5rem, 2.3vw, 2.1rem)', lineHeight: 1.18 }}
            >
              {t.hero.title}
            </p>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#5E5850] sm:text-[17px]">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#catalog"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-[#181615] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(24,22,21,0.5)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#2F2B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181615]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </a>

              <a
                href={whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1F6442] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#185034] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6442]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} />
                <span>{t.hero.ctaWhatsapp}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Gallery Showcase Column — Ala-Too & Kyrgyz Girls */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-2xl border border-[#E4DFD6] bg-[#EFECE6] shadow-[0_24px_50px_-22px_rgba(24,22,21,0.22)] lg:col-span-7"
          >
            {!imgError ? (
              <img
                src="/src/assets/images/hero_alatoo_kyrgyz_girls_1796402669607.jpg"
                alt={t.hero.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="aspect-[16/10] h-full w-full object-cover object-center lg:aspect-auto lg:min-h-[490px]"
              />
            ) : (
              <div className="flex aspect-[16/10] h-full min-h-[340px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] to-[#E2DDD4] p-8 text-center">
                <span className="font-serif-display text-4xl font-bold uppercase tracking-[0.24em] text-[#181615]">
                  {STORE_NAME}
                </span>
                <span className="mt-2 text-sm text-[#5E5850]">{t.hero.featuredProductLabel}</span>
              </div>
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-white">
                <span className="font-serif-display text-sm font-semibold uppercase tracking-[0.2em] text-white">
                  {STORE_NAME} · Ала-Тоо
                </span>
                <span className="text-xs font-medium tracking-wide text-[#F2DFCE] sm:text-sm">
                  {t.hero.kicker}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Service Trust Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E4DFD6] pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {t.trustStrip.items.map((item, idx) => (
            <div key={item.title} className="flex flex-col gap-1">
              <span className="tabular-nums font-serif-display text-xs italic text-[#8C5A3C]">
                0{idx + 1}.
              </span>
              <h2 className="text-sm font-semibold text-[#181615]">{item.title}</h2>
              <p className="text-xs leading-relaxed text-[#6E675F] sm:text-sm">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
