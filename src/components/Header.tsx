import { useState } from 'react';
import { Instagram, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { INSTAGRAM_URL } from '../config/storeConfig';
import { TranslationDictionary } from '../data/translations';
import { Language } from '../types/store';
import { IzimBrandMark } from './IzimBrandMark';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  onFocusSearch: () => void;
  t: TranslationDictionary;
}

export function Header({
  lang,
  onChangeLang,
  cartCount,
  onOpenCart,
  onFocusSearch,
  t,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#collections', label: t.nav.collections },
    { href: '#catalog', label: t.nav.catalog },
    { href: '#delivery', label: t.nav.delivery },
    { href: '#returns', label: t.nav.returns },
    { href: '#faq', label: t.nav.faq },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DFD6] bg-[#F7F5F2]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Editorial Serif Brand Wordmark with Kyrgyz Oymo Ornament */}
        <a
          href="#top"
          aria-label="IZIM"
          className="shrink-0 whitespace-nowrap transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181615]"
        >
          <IzimBrandMark variant="header" />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#5E5850] md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#181615] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#8C5A3C] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181615]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher, Search, Instagram, Cart */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex shrink-0 items-center rounded-lg border border-[#E4DFD6] bg-white p-0.5 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => onChangeLang('ky')}
              className={`min-h-[32px] shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${
                lang === 'ky'
                  ? 'bg-[#181615] text-white'
                  : 'text-[#5E5850] hover:text-[#181615]'
              }`}
              aria-pressed={lang === 'ky'}
            >
              <span className="sm:hidden">КЫР</span>
              <span className="hidden sm:inline">Кыргызча</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ru')}
              className={`min-h-[32px] shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${
                lang === 'ru'
                  ? 'bg-[#181615] text-white'
                  : 'text-[#5E5850] hover:text-[#181615]'
              }`}
              aria-pressed={lang === 'ru'}
            >
              <span className="sm:hidden">РУС</span>
              <span className="hidden sm:inline">Русский</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onFocusSearch}
            aria-label={t.header.searchToggleLabel}
            title={t.header.searchToggleLabel}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#181615] transition-colors duration-150 hover:bg-[#EAE5DC] focus-visible:outline-2 focus-visible:outline-[#181615]"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.header.instagramLabel}
            title={t.header.instagramLabel}
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#181615] transition-colors duration-150 hover:bg-[#EAE5DC] focus-visible:outline-2 focus-visible:outline-[#181615] sm:inline-flex"
          >
            <Instagram className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${t.header.cartLabel} (${cartCount})`}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#181615] px-3.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#2F2B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181615] sm:px-4"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span className="hidden sm:inline">{t.header.cartLabel}</span>
            <span className="tabular-nums text-[#D8B9A3]">{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.header.closeMenu : t.header.menuLabel}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#181615] transition-colors duration-150 hover:bg-[#EAE5DC] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E4DFD6] bg-[#F7F5F2] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#181615] transition-colors hover:bg-[#EAE5DC]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#181615] transition-colors hover:bg-[#EAE5DC]"
            >
              {t.nav.contact}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#E4DFD6] bg-white px-3 text-sm font-semibold text-[#181615]"
            >
              <Instagram className="h-4 w-4" />
              <span>{t.header.instagramLabel}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
