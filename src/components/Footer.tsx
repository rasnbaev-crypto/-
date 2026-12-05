import { Instagram, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, INSTAGRAM_URL, STORE_NAME } from '../config/storeConfig';
import { TranslationDictionary } from '../data/translations';
import { Language } from '../types/store';
import { IzimBrandMark } from './IzimBrandMark';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationDictionary;
}

export function Footer({ lang, onChangeLang, t }: FooterProps) {
  const whatsappChatUrl = getWhatsAppUrl(t.whatsappTemplates.greeting);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4DFD6] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#top"
              aria-label={STORE_NAME}
              className="inline-flex items-center transition-opacity hover:opacity-80"
            >
              <IzimBrandMark variant="footer" />
            </a>
            <p className="mt-2 text-sm text-[#5E5850]">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 text-sm font-medium text-[#181615]">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E4DFD6] bg-[#F7F5F2] px-4 py-2 transition-colors hover:border-[#8C5A3C]"
            >
              <Instagram className="h-4 w-4" />
              <span>{t.footer.instagramLink}</span>
            </a>

            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1F6442] px-4 py-2 text-white transition-colors hover:bg-[#185034]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.footer.whatsappLink}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-[#E4DFD6] pt-6 text-xs text-[#6E675F] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © {currentYear} {STORE_NAME}. {t.footer.rights}
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onChangeLang('ky')}
              className={`font-semibold transition-colors ${
                lang === 'ky'
                  ? 'text-[#181615] underline decoration-[#8C5A3C] underline-offset-4'
                  : 'hover:text-[#181615]'
              }`}
            >
              Кыргызча
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onChangeLang('ru')}
              className={`font-semibold transition-colors ${
                lang === 'ru'
                  ? 'text-[#181615] underline decoration-[#8C5A3C] underline-offset-4'
                  : 'hover:text-[#181615]'
              }`}
            >
              Русский
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
