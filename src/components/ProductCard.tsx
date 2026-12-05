import { useState } from 'react';
import { Check, CreditCard, Eye, ShoppingBag } from 'lucide-react';
import { TranslationDictionary } from '../data/translations';
import { Language, Product } from '../types/store';
import { formatSom } from '../utils/formatters';

interface ProductCardProps {
  product: Product;
  lang: Language;
  t: TranslationDictionary;
  onSelectProduct: (product: Product, selectedSize: number) => void;
  onAddToCart: (productId: string, size: number) => void;
  onBuyOnline: (productId: string, size: number) => void;
}

export function ProductCard({
  product,
  lang,
  t,
  onSelectProduct,
  onAddToCart,
  onBuyOnline,
}: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<number>(product.sizes[0]);
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    onAddToCart(product.id, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleOpenDetails = () => {
    onSelectProduct(product, selectedSize);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4DFD6] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-16px_rgba(24,22,21,0.16)]">
      {/* Clickable 4:3 Studio Image Container */}
      <button
        type="button"
        onClick={handleOpenDetails}
        aria-label={`${product.name[lang]} — ${t.productDetail.viewDetailsHint}`}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#EFECE6] text-left focus-visible:outline-2 focus-visible:outline-[#181615]"
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name[lang]}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] to-[#E2DDD4] p-6 text-center">
            <ShoppingBag className="h-8 w-8 text-[#6E675F]" strokeWidth={1.5} />
            <span className="mt-2 text-xs font-medium text-[#5E5850]">{product.name[lang]}</span>
          </div>
        )}

        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs transition-opacity group-hover:bg-black/80">
          <Eye className="h-3 w-3" />
          <span>{product.gallery.length}</span>
        </span>
      </button>

      {/* Product Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {/* Unboxed Metadata Line */}
          <div className="flex items-center gap-2 text-xs font-medium text-[#6E675F]">
            <span className="uppercase tracking-wider">
              {t.catalog.categories[product.category]}
            </span>
            <span aria-hidden="true">·</span>
            <span className={product.tag ? 'font-semibold text-[#8C5A3C]' : ''}>
              {product.tag ? product.tag[lang] : t.catalog.card.inStock}
            </span>
          </div>

          <button
            type="button"
            onClick={handleOpenDetails}
            className="mt-2 flex w-full cursor-pointer items-start justify-between gap-3 text-left focus-visible:outline-2 focus-visible:outline-[#181615]"
          >
            <h3 className="text-[17px] font-semibold leading-snug text-[#181615] transition-colors group-hover:text-[#8C5A3C]">
              {product.name[lang]}
            </h3>
            <span className="tabular-nums shrink-0 whitespace-nowrap text-[15px] font-bold text-[#181615]">
              {formatSom(product.price, t.catalog.card.currency)}
            </span>
          </button>

          <p className="mt-1 text-sm text-[#5E5850]">{product.subtitle[lang]}</p>
          <p className="mt-1 text-xs text-[#867E75]">{product.material[lang]}</p>

          <button
            type="button"
            onClick={handleOpenDetails}
            className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#8C5A3C] underline underline-offset-4 hover:text-[#181615]"
          >
            <span>{t.productDetail.viewDetailsHint}</span>
          </button>
        </div>

        {/* Size Selection & Purchase Actions */}
        <div className="mt-4 border-t border-[#F0ECE4] pt-4">
          <div className="flex items-center justify-between text-xs text-[#5E5850]">
            <span>{t.catalog.card.sizeTitle}</span>
            <span className="tabular-nums font-semibold text-[#181615]">EU {selectedSize}</span>
          </div>

          <div
            className="mt-2.5 flex flex-wrap gap-1.5"
            role="radiogroup"
            aria-label={t.catalog.card.sizeTitle}
          >
            {product.sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedSize(size)}
                  className={`tabular-nums inline-flex min-h-[36px] min-w-[40px] items-center justify-center rounded-md border px-2.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#181615] ${
                    isSelected
                      ? 'border-[#181615] bg-[#181615] text-white shadow-2xs'
                      : 'border-[#E4DFD6] bg-[#F7F5F2] text-[#181615] hover:border-[#8C5A3C]/60'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181615] ${
                justAdded
                  ? 'bg-[#1F6442] text-white'
                  : 'bg-[#181615] text-white hover:bg-[#2F2B28]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2.25} />
                  <span>{t.catalog.card.addedFeedback}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t.catalog.card.addToCart}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onBuyOnline(product.id, selectedSize)}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#E4DFD6] bg-[#F7F5F2] px-4 py-2 text-sm font-semibold text-[#181615] transition-colors duration-150 hover:border-[#8C5A3C] hover:bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181615]"
            >
              <CreditCard className="h-4 w-4 text-[#8C5A3C]" strokeWidth={1.75} />
              <span>{t.catalog.card.buyOnline}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
