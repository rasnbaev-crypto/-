import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  MessageCircle,
  Ruler,
  ShoppingBag,
  X,
} from 'lucide-react';
import { getWhatsAppUrl } from '../config/storeConfig';
import { TranslationDictionary } from '../data/translations';
import { Language, Product } from '../types/store';
import { formatSom } from '../utils/formatters';

interface ProductDetailSheetProps {
  product: Product | null;
  initialSize?: number;
  onClose: () => void;
  lang: Language;
  t: TranslationDictionary;
  onAddToCart: (productId: string, size: number) => void;
  onBuyOnline: (productId: string, size: number) => void;
}

export function ProductDetailSheet({
  product,
  initialSize,
  onClose,
  lang,
  t,
  onAddToCart,
  onBuyOnline,
}: ProductDetailSheetProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number>(40);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setActivePhotoIndex(0);
    setSelectedSize(
      initialSize && product.sizes.includes(initialSize) ? initialSize : product.sizes[0]
    );
    setJustAdded(false);
  }, [product, initialSize]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const photos = product.gallery.length > 0
    ? product.gallery
    : [{ image: product.image, caption: product.subtitle }];

  const safeIndex = activePhotoIndex < photos.length ? activePhotoIndex : 0;
  const activePhoto = photos[safeIndex];

  const handlePrevPhoto = () => {
    setActivePhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = () => {
    setActivePhotoIndex((prev) => (prev + 1) % photos.length);
  };

  const handleAdd = () => {
    onAddToCart(product.id, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleBuy = () => {
    onClose();
    onBuyOnline(product.id, selectedSize);
  };

  const whatsappInquiry =
    lang === 'ky'
      ? `Саламатсызбы! "${product.name.ky}" (EU ${selectedSize}) боюнча суроом бар эле.`
      : `Здравствуйте! У меня есть вопрос по модели "${product.name.ru}" (EU ${selectedSize}).`;
  const whatsappUrl = getWhatsAppUrl(whatsappInquiry);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name[lang]}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      {/* Slide-Up Detail Sheet */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-[#E4DFD6] bg-[#F7F5F2] shadow-2xl sm:rounded-2xl"
      >
        {/* Sticky Top Sheet Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E4DFD6] bg-white px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium uppercase tracking-wider text-[#8C5A3C]">
              {t.catalog.categories[product.category]}
            </p>
            <h2 className="font-serif-display truncate text-lg font-semibold text-[#181615] sm:text-xl">
              {product.name[lang]}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.productDetail.closeLabel}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#5E5850] transition-colors hover:bg-[#EFECE6] hover:text-[#181615]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body (Top Gallery + Specs + Pinduoduo-style Bottom Description & Photos Feed) */}
        <div className="flex-1 overflow-y-auto">
          {/* Top Gallery & Summary Block */}
          <div className="bg-white px-4 pb-6 pt-4 sm:px-6">
            {/* Main Gallery Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EFECE6]">
              <img
                src={activePhoto.image}
                alt={product.name[lang]}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevPhoto}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/75"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPhoto}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/75"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <span className="tabular-nums absolute bottom-3 right-3 rounded-md bg-black/65 px-2.5 py-1 text-xs font-medium text-white">
                {t.productDetail.photoCounter(safeIndex + 1, photos.length)}
              </span>
            </div>

            {/* Thumbnail Strip */}
            {photos.length > 1 && (
              <div className="mt-3 flex items-center gap-2.5 overflow-x-auto pb-1">
                {photos.map((photo, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={`${photo.image}-${idx}`}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                        isActive
                          ? 'border-[#181615] opacity-100'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.image}
                        alt={photo.caption[lang]}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Price, Title & Key Highlights */}
            <div className="mt-5 border-t border-[#F0ECE4] pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <span className="tabular-nums font-serif-display text-2xl font-bold text-[#181615] sm:text-3xl">
                  {formatSom(product.price, t.catalog.card.currency)}
                </span>
                <span className="text-xs font-medium text-[#1F6442]">
                  {product.tag ? `${product.tag[lang]} · ` : ''}
                  {t.catalog.card.inStock}
                </span>
              </div>

              <h3 className="mt-2 text-lg font-semibold text-[#181615] sm:text-xl">
                {product.name[lang]}
              </h3>
              <p className="mt-1 text-sm text-[#5E5850]">{product.subtitle[lang]}</p>
              <p className="mt-2 text-xs text-[#8C5A3C]">{t.productDetail.deliveryGuarantee}</p>

              {/* Size Picker */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-medium text-[#5E5850]">
                  <span>{t.catalog.card.sizeTitle}</span>
                  <span className="tabular-nums font-semibold text-[#181615]">
                    EU {selectedSize}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`tabular-nums inline-flex min-h-[40px] min-w-[46px] items-center justify-center rounded-lg border px-3 text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'border-[#181615] bg-[#181615] text-white'
                            : 'border-[#E4DFD6] bg-[#F7F5F2] text-[#181615] hover:border-[#8C5A3C]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Pinduoduo-Style Bottom Detail Feed: Full Description, Specs, Size Chart, and Stacked Detail Photos */}
          <div className="mt-3 space-y-3 pb-6">
            {/* Description & Specs Card */}
            <div className="border-y border-[#E4DFD6] bg-white px-4 py-6 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-6 bg-[#8C5A3C]" aria-hidden="true" />
                <h4 className="font-serif-display text-lg font-semibold text-[#181615] sm:text-xl">
                  {t.productDetail.detailsSectionTitle}
                </h4>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#46413C] sm:text-[15px]">
                {product.description[lang]}
              </p>

              {/* Specifications Table */}
              <h5 className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#6E675F]">
                {t.productDetail.specsTitle}
              </h5>
              <dl className="mt-2.5 divide-y divide-[#F0ECE4] border-y border-[#F0ECE4]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label.ru}
                    className="grid grid-cols-1 gap-1 py-2.5 text-sm sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="font-medium text-[#6E675F]">{spec.label[lang]}</dt>
                    <dd className="font-medium text-[#181615] sm:col-span-2">
                      {spec.value[lang]}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Size Guide Table */}
              <div className="mt-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6E675F]">
                  <Ruler className="h-3.5 w-3.5 text-[#8C5A3C]" />
                  <h5>{t.productDetail.sizeChartTitle}</h5>
                </div>
                <div className="mt-2.5 overflow-x-auto rounded-lg border border-[#E4DFD6]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F7F5F2] text-[#5E5850]">
                      <tr>
                        <th className="px-3.5 py-2.5 font-semibold">{t.productDetail.euCol}</th>
                        <th className="px-3.5 py-2.5 font-semibold">{t.productDetail.cmCol}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0ECE4]">
                      {product.sizeChart.map((row) => {
                        const isSelected = row.eu === selectedSize;
                        return (
                          <tr
                            key={row.eu}
                            onClick={() => setSelectedSize(row.eu)}
                            className={`cursor-pointer transition-colors ${
                              isSelected ? 'bg-[#EFECE6] font-semibold' : 'hover:bg-[#F7F5F2]'
                            }`}
                          >
                            <td className="tabular-nums px-3.5 py-2 text-[#181615]">
                              EU {row.eu}
                            </td>
                            <td className="tabular-nums px-3.5 py-2 text-[#46413C]">
                              {row.cm} см
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Vertical Stacked Product Photos & Captions (Pinduoduo-style bottom feed) */}
            <div className="border-y border-[#E4DFD6] bg-white px-4 py-6 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-6 bg-[#8C5A3C]" aria-hidden="true" />
                <h4 className="font-serif-display text-lg font-semibold text-[#181615] sm:text-xl">
                  {t.productDetail.photoGalleryTitle}
                </h4>
              </div>

              <div className="mt-4 space-y-5">
                {photos.map((photo, idx) => (
                  <figure
                    key={`detail-${photo.image}-${idx}`}
                    className="overflow-hidden rounded-xl border border-[#E4DFD6] bg-[#F7F5F2]"
                  >
                    <img
                      src={photo.image}
                      alt={photo.caption[lang]}
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover object-center"
                    />
                    <figcaption className="px-4 py-3 text-sm leading-relaxed text-[#46413C]">
                      <span className="tabular-nums mr-2 font-serif-display italic text-[#8C5A3C]">
                        0{idx + 1}.
                      </span>
                      {photo.caption[lang]}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Purchase Bar */}
        <div className="flex items-center gap-2.5 border-t border-[#E4DFD6] bg-white px-4 py-3 sm:px-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.info.contactWhatsappButton}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#1F6442]/30 bg-[#1F6442]/10 text-[#1F6442] transition-colors hover:bg-[#1F6442] hover:text-white"
          >
            <MessageCircle className="h-5 w-5" />
          </a>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
              justAdded
                ? 'border-[#1F6442] bg-[#1F6442] text-white'
                : 'border-[#181615] bg-white text-[#181615] hover:bg-[#F7F5F2]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4 shrink-0" />
                <span className="truncate">{t.catalog.card.addedFeedback}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4 shrink-0" />
                <span className="truncate">{t.catalog.card.addToCart}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleBuy}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#181615] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2F2B28] sm:text-sm"
          >
            <CreditCard className="h-4 w-4 shrink-0 text-[#D8B9A3]" />
            <span className="truncate">{t.catalog.card.buyOnline}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
