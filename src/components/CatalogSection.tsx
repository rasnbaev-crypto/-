import { RefObject } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { TranslationDictionary } from '../data/translations';
import {
  CategoryId,
  Language,
  PriceRangeId,
  Product,
  SortOption,
} from '../types/store';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: Product[];
  allSizes: number[];
  lang: Language;
  t: TranslationDictionary;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: CategoryId;
  onCategoryChange: (cat: CategoryId) => void;
  selectedSize: number | 'all';
  onSizeChange: (size: number | 'all') => void;
  selectedPriceRange: PriceRangeId;
  onPriceRangeChange: (range: PriceRangeId) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onClearFilters: () => void;
  onSelectProduct: (product: Product, selectedSize: number) => void;
  onAddToCart: (productId: string, size: number) => void;
  onBuyOnline: (productId: string, size: number) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
}

const CATEGORIES: CategoryId[] = ['all', 'men', 'women', 'kids', 'sport'];
const PRICE_RANGES: PriceRangeId[] = ['all', 'under_4500', '4500_7000', 'over_7000'];

export function CatalogSection({
  products,
  allSizes,
  lang,
  t,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedSize,
  onSizeChange,
  selectedPriceRange,
  onPriceRangeChange,
  sortBy,
  onSortChange,
  onClearFilters,
  onSelectProduct,
  onAddToCart,
  onBuyOnline,
  searchInputRef,
}: CatalogSectionProps) {
  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedSize !== 'all' ||
    selectedPriceRange !== 'all' ||
    searchQuery.trim().length > 0;

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      {/* Section Heading & Live Search */}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-serif-display text-3xl font-semibold tracking-[-0.01em] text-[#181615] sm:text-4xl">
            {t.catalog.sectionTitle}
          </h2>
          <p className="mt-2 text-sm text-[#5E5850] sm:text-base">
            {t.catalog.sectionSubtitle}
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E675F]"
            strokeWidth={1.75}
          />
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.catalog.searchPlaceholder}
            className="min-h-[44px] w-full rounded-lg border border-[#E4DFD6] bg-white py-2.5 pl-10 pr-10 text-sm text-[#181615] placeholder:text-[#968F86] focus:border-[#8C5A3C] focus:outline-none"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={t.catalog.clearFilters}
              className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#6E675F] hover:bg-[#EFECE6] hover:text-[#181615]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#E4DFD6] pb-5">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-[#181615] text-white shadow-sm'
                  : 'border border-[#E4DFD6] bg-white text-[#5E5850] hover:border-[#8C5A3C]/50 hover:text-[#181615]'
              }`}
            >
              {t.catalog.categories[category]}
            </button>
          );
        })}
      </div>

      {/* Size, Price, and Sort Controls */}
      <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Size Filter Strip */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6E675F]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#8C5A3C]" />
            <span>{t.catalog.sizeLabel}:</span>
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <button
              type="button"
              onClick={() => onSizeChange('all')}
              className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-md border px-3 text-xs font-semibold transition-colors ${
                selectedSize === 'all'
                  ? 'border-[#181615] bg-[#181615] text-white'
                  : 'border-[#E4DFD6] bg-white text-[#5E5850] hover:text-[#181615]'
              }`}
            >
              {t.catalog.allSizes}
            </button>
            {allSizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => onSizeChange(isSelected ? 'all' : size)}
                  className={`tabular-nums min-h-[36px] min-w-[38px] shrink-0 rounded-md border px-2.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'border-[#181615] bg-[#181615] text-white'
                      : 'border-[#E4DFD6] bg-white text-[#5E5850] hover:border-[#8C5A3C]/60 hover:text-[#181615]'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Range & Sort */}
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-medium text-[#5E5850]">
            <span className="shrink-0">{t.catalog.priceLabel}:</span>
            <select
              value={selectedPriceRange}
              onChange={(e) => onPriceRangeChange(e.target.value as PriceRangeId)}
              className="min-h-[38px] rounded-lg border border-[#E4DFD6] bg-white px-3 py-1.5 text-xs font-semibold text-[#181615] focus:border-[#8C5A3C] focus:outline-none"
            >
              {PRICE_RANGES.map((rangeId) => (
                <option key={rangeId} value={rangeId}>
                  {t.catalog.priceRanges[rangeId]}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-xs font-medium text-[#5E5850]">
            <span className="shrink-0">{t.catalog.sortLabel}:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="min-h-[38px] rounded-lg border border-[#E4DFD6] bg-white px-3 py-1.5 text-xs font-semibold text-[#181615] focus:border-[#8C5A3C] focus:outline-none"
            >
              <option value="featured">{t.catalog.sortOptions.featured}</option>
              <option value="price_asc">{t.catalog.sortOptions.price_asc}</option>
              <option value="price_desc">{t.catalog.sortOptions.price_desc}</option>
            </select>
          </label>
        </div>
      </div>

      {/* Results Count & Reset */}
      <div className="mt-5 flex items-center justify-between border-t border-[#E4DFD6]/70 pt-4 text-xs text-[#6E675F]">
        <span className="tabular-nums font-medium">{t.catalog.resultsCount(products.length)}</span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="font-semibold text-[#8C5A3C] underline underline-offset-4 hover:text-[#181615]"
          >
            {t.catalog.clearFilters}
          </button>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {products.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              lang={lang}
              t={t}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
              onBuyOnline={onBuyOnline}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-[#E4DFD6] bg-white px-6 py-14 text-center">
          <h3 className="font-serif-display text-xl font-semibold text-[#181615]">
            {t.catalog.emptyTitle}
          </h3>
          <p className="mt-2 text-sm text-[#5E5850]">{t.catalog.emptySubtitle}</p>
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#181615] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2F2B28]"
          >
            {t.catalog.clearFilters}
          </button>
        </div>
      )}
    </section>
  );
}
