import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { TranslationDictionary } from '../data/translations';
import { CategoryId, Product } from '../types/store';

interface CategoryShowcaseProps {
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  products: Product[];
  t: TranslationDictionary;
}

export function CategoryShowcase({
  selectedCategory,
  onSelectCategory,
  products,
  t,
}: CategoryShowcaseProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const getCategoryCount = (cat: 'men' | 'women' | 'kids') =>
    products.filter((item) => item.category === cat).length;

  return (
    <section
      id="collections"
      className="border-b border-[#E4DFD6] bg-white/60 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif-display text-3xl font-semibold tracking-[-0.01em] text-[#181615] sm:text-4xl">
              {t.collections.sectionTitle}
            </h2>
            <p className="mt-2 text-sm text-[#5E5850] sm:text-base">
              {t.collections.sectionSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start whitespace-nowrap text-sm font-semibold text-[#8C5A3C] underline underline-offset-4 transition-colors hover:text-[#181615] sm:self-auto"
          >
            <span>{t.collections.viewAll}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {t.collections.cards.map((card) => {
            const isSelected = selectedCategory === card.id;
            const count = getCategoryCount(card.id);
            const hasFailed = failedImages[card.id];

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectCategory(card.id)}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-18px_rgba(24,22,21,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181615] ${
                  isSelected
                    ? 'border-[#8C5A3C] ring-1 ring-[#8C5A3C]/35 shadow-[0_14px_30px_-16px_rgba(140,90,60,0.28)]'
                    : 'border-[#E4DFD6]'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
                  {!hasFailed ? (
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [card.id]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] to-[#E2DDD4] p-6 text-center">
                      <span className="font-serif-display text-2xl font-semibold text-[#181615]">
                        {card.title}
                      </span>
                      <span className="mt-1 text-xs text-[#6E675F]">{card.sizeRange}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#6E675F]">
                      <span className="tabular-nums">{card.sizeRange}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{t.collections.countLabel(count)}</span>
                    </div>

                    <h3 className="font-serif-display mt-2 text-2xl font-semibold tracking-[-0.01em] text-[#181615]">
                      {card.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#5E5850]">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#EFECE6] pt-4 text-sm font-semibold">
                    <span
                      className={
                        isSelected
                          ? 'inline-flex items-center gap-1.5 text-[#8C5A3C]'
                          : 'text-[#181615] transition-colors group-hover:text-[#8C5A3C]'
                      }
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-4 w-4" strokeWidth={2.25} />
                          <span>{t.collections.selectedLabel}</span>
                        </>
                      ) : (
                        <span>{t.collections.openSection}</span>
                      )}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[#8C5A3C] transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={2}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
