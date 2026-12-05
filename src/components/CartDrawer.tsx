import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { getWhatsAppUrl } from '../config/storeConfig';
import { TranslationDictionary } from '../data/translations';
import { CartItem, Language, OrderFormData, PaymentMethod, Product } from '../types/store';
import { buildOrderWhatsAppMessage, formatSom } from '../utils/formatters';

export type DrawerStep = 'cart' | 'checkout' | 'success';

interface CartDrawerProps {
  isOpen: boolean;
  step: DrawerStep;
  onStepChange: (step: DrawerStep) => void;
  onClose: () => void;
  cartItems: CartItem[];
  products: Product[];
  lang: Language;
  t: TranslationDictionary;
  onUpdateQty: (productId: string, size: number, delta: number) => void;
  onRemoveItem: (productId: string, size: number) => void;
  onClearCart: () => void;
}

interface ConfirmedOnlineOrder {
  orderId: string;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  summaryText: string;
  whatsappCopyUrl: string;
}

const INITIAL_FORM: OrderFormData = {
  fullName: '',
  phone: '',
  address: '',
  paymentMethod: 'cash',
  comment: '',
};

const PAYMENT_OPTIONS: PaymentMethod[] = ['cash', 'qr', 'card'];

export function CartDrawer({
  isOpen,
  step,
  onStepChange,
  onClose,
  cartItems,
  products,
  lang,
  t,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [form, setForm] = useState<OrderFormData>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState<string>('');
  const [whatsappOrderUrl, setWhatsappOrderUrl] = useState<string>('');
  const [onlineOrder, setOnlineOrder] = useState<ConfirmedOnlineOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'success' && cartItems.length > 0) {
      onStepChange('cart');
    }
  }, [isOpen, step, cartItems.length, onStepChange]);

  if (!isOpen) return null;

  const detailedItems = cartItems
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is CartItem & { product: Product } => entry !== null);

  const totalAmount = detailedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = detailedItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleClose = () => {
    if (step === 'success') {
      onStepChange('cart');
      setOnlineOrder(null);
    }
    setErrorMsg(null);
    onClose();
  };

  const validateForm = (): boolean => {
    setErrorMsg(null);
    const nameTrimmed = form.fullName.trim();
    const phoneTrimmed = form.phone.trim();
    const addressTrimmed = form.address.trim();

    if (!nameTrimmed || !phoneTrimmed || !addressTrimmed) {
      setErrorMsg(t.checkout.requiredError);
      return false;
    }

    const digitsCount = phoneTrimmed.replace(/\D/g, '').length;
    if (digitsCount < 9) {
      setErrorMsg(t.checkout.phoneError);
      return false;
    }

    return true;
  };

  const handleOnlineSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm() || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartItems,
          customer: form,
        }),
      });

      const data = (await response.json()) as {
        orderId?: string;
        totalAmount?: number;
        error?: string;
      };

      if (!response.ok || !data.orderId) {
        throw new Error(data.error || 'Order request failed');
      }

      const summaryText = buildOrderWhatsAppMessage(cartItems, products, form, lang, t);
      const copyWithId = `#${data.orderId}\n${summaryText}`;

      setOnlineOrder({
        orderId: data.orderId,
        totalAmount: data.totalAmount ?? totalAmount,
        paymentMethod: form.paymentMethod,
        summaryText: copyWithId,
        whatsappCopyUrl: getWhatsAppUrl(copyWithId),
      });
      setGeneratedMessage('');
      setWhatsappOrderUrl('');
      onStepChange('success');
      onClearCart();
      setForm(INITIAL_FORM);
    } catch {
      setErrorMsg(t.checkout.orderError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsappSubmit = () => {
    if (!validateForm()) return;

    const message = buildOrderWhatsAppMessage(cartItems, products, form, lang, t);
    const url = getWhatsAppUrl(message);

    setOnlineOrder(null);
    setGeneratedMessage(message);
    setWhatsappOrderUrl(url);
    onStepChange('success');
    onClearCart();
    setForm(INITIAL_FORM);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.title}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px] transition-opacity"
        onClick={handleClose}
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F5F2] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E4DFD6] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  onStepChange('cart');
                }}
                aria-label={t.cart.backToCart}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#181615] hover:bg-[#EFECE6]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-serif-display text-xl font-semibold text-[#181615]">
              {step === 'cart' && t.cart.title}
              {step === 'checkout' && t.checkout.title}
              {step === 'success' &&
                (onlineOrder ? t.checkout.onlineSuccessTitle : t.checkout.successTitle)}
            </h2>
            {step === 'cart' && totalCount > 0 && (
              <span className="tabular-nums text-xs font-medium text-[#6E675F]">
                · {t.cart.itemsCount(totalCount)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label={t.header.closeMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#5E5850] hover:bg-[#EFECE6] hover:text-[#181615]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'cart' && (
            <>
              {detailedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E5E2DC] bg-white text-[#6B6760]">
                    <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display mt-4 text-base font-semibold text-[#141413]">
                    {t.cart.emptyTitle}
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-[#575551]">
                    {t.cart.emptySubtitle}
                  </p>
                  <a
                    href="#catalog"
                    onClick={handleClose}
                    className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#141413] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2B2A28]"
                  >
                    {t.cart.browseCatalog}
                  </a>
                </div>
              ) : (
                <div className="flex flex-col divide-y divide-[#E5E2DC]">
                  {detailedItems.map(({ product, size, quantity }) => (
                    <div
                      key={`${product.id}-${size}`}
                      className="flex gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <img
                        src={product.image}
                        alt={product.name[lang]}
                        referrerPolicy="no-referrer"
                        className="h-20 w-24 shrink-0 rounded-lg border border-[#E5E2DC] bg-white object-cover"
                      />

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-semibold text-[#141413]">
                              {product.name[lang]}
                            </h3>
                            <p className="tabular-nums mt-0.5 text-xs text-[#6B6760]">
                              {t.cart.size}: EU {size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id, size)}
                            aria-label={t.cart.remove}
                            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#8E8A82] hover:bg-[#ECEAE4] hover:text-[#141413]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-lg border border-[#E5E2DC] bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, size, -1)}
                              aria-label="-"
                              className="inline-flex h-8 w-8 items-center justify-center text-[#141413] hover:bg-[#F2F0EC]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="tabular-nums min-w-[28px] text-center text-xs font-semibold text-[#141413]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, size, 1)}
                              aria-label="+"
                              className="inline-flex h-8 w-8 items-center justify-center text-[#141413] hover:bg-[#F2F0EC]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="tabular-nums text-sm font-bold text-[#141413]">
                            {formatSom(product.price * quantity, t.catalog.card.currency)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="online-checkout-form" onSubmit={handleOnlineSubmit} className="space-y-4">
              <p className="text-sm leading-relaxed text-[#575551]">{t.checkout.subtitle}</p>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141413]">
                  {t.checkout.fullNameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder={t.checkout.fullNamePlaceholder}
                  className="min-h-[44px] w-full rounded-lg border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E8A82] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141413]">
                  {t.checkout.phoneLabel} *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder={t.checkout.phonePlaceholder}
                  className="min-h-[44px] w-full rounded-lg border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E8A82] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141413]">
                  {t.checkout.addressLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder={t.checkout.addressPlaceholder}
                  className="min-h-[44px] w-full rounded-lg border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E8A82] focus:border-[#141413] focus:outline-none"
                />
              </div>

              <div>
                <span className="mb-2 block text-xs font-semibold text-[#141413]">
                  {t.checkout.paymentLabel}
                </span>
                <div className="space-y-2">
                  {PAYMENT_OPTIONS.map((method) => {
                    const checked = form.paymentMethod === method;
                    return (
                      <label
                        key={method}
                        className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                          checked
                            ? 'border-[#141413] bg-white font-semibold text-[#141413]'
                            : 'border-[#E5E2DC] bg-white/60 text-[#575551] hover:border-[#141413]/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={checked}
                          onChange={() => setForm({ ...form, paymentMethod: method })}
                          className="h-4 w-4 accent-[#141413]"
                        />
                        <span>{t.checkout.paymentMethods[method]}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#141413]">
                  {t.checkout.commentLabel}
                </label>
                <textarea
                  rows={2}
                  value={form.comment}
                  onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  placeholder={t.checkout.commentPlaceholder}
                  className="w-full rounded-lg border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E8A82] focus:border-[#141413] focus:outline-none"
                />
              </div>
            </form>
          )}

          {step === 'success' && (
            <div className="space-y-5 py-2">
              <div className="flex items-start gap-3 rounded-xl border border-[#1E6B45]/25 bg-[#1E6B45]/10 p-4 text-[#14472D]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E6B45]" />
                <div>
                  <h3 className="font-display text-sm font-bold">
                    {onlineOrder ? t.checkout.onlineSuccessTitle : t.checkout.successTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed">
                    {onlineOrder ? t.checkout.onlineSuccessSubtitle : t.checkout.successSubtitle}
                  </p>
                </div>
              </div>

              {onlineOrder && (
                <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#E5E2DC] bg-white p-4 text-xs">
                  <div>
                    <span className="text-[#6B6760]">{t.checkout.orderNumberLabel}</span>
                    <p className="tabular-nums mt-0.5 font-display text-sm font-bold text-[#141413]">
                      #{onlineOrder.orderId}
                    </p>
                  </div>
                  <div>
                    <span className="text-[#6B6760]">{t.cart.subtotal}</span>
                    <p className="tabular-nums mt-0.5 font-display text-sm font-bold text-[#141413]">
                      {formatSom(onlineOrder.totalAmount, t.catalog.card.currency)}
                    </p>
                  </div>
                  <div className="col-span-2 border-t border-[#F0EDE6] pt-2.5">
                    <span className="text-[#6B6760]">{t.checkout.paymentDetailsLabel}: </span>
                    <span className="font-semibold text-[#141413]">
                      {t.checkout.paymentMethods[onlineOrder.paymentMethod]}
                    </span>
                  </div>
                </div>
              )}

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6B6760]">
                  {t.checkout.messagePreviewLabel}
                </p>
                <pre className="whitespace-pre-wrap rounded-xl border border-[#E5E2DC] bg-white p-4 font-sans text-xs leading-relaxed text-[#141413]">
                  {onlineOrder ? onlineOrder.summaryText : generatedMessage}
                </pre>
              </div>

              <a
                href={onlineOrder ? onlineOrder.whatsappCopyUrl : whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#1E6B45] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#175536]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {onlineOrder ? t.checkout.sendCopyWhatsapp : t.checkout.openWhatsappAgain}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setOnlineOrder(null);
                  onStepChange('cart');
                  handleClose();
                }}
                className="inline-flex min-h-[42px] w-full items-center justify-center rounded-lg border border-[#E5E2DC] bg-white px-5 py-2.5 text-sm font-semibold text-[#141413] hover:bg-[#F2F0EC]"
              >
                {t.checkout.startNewOrder}
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== 'success' && detailedItems.length > 0 && (
          <div className="border-t border-[#E5E2DC] bg-white px-5 py-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-[#575551]">{t.cart.subtotal}</span>
              <span className="tabular-nums font-display text-lg font-bold text-[#141413]">
                {formatSom(totalAmount, t.catalog.card.currency)}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#7D7972]">{t.cart.deliveryNote}</p>

            {step === 'cart' ? (
              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onStepChange('checkout')}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#141413] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2B2A28]"
                >
                  <CreditCard className="h-4 w-4" strokeWidth={1.75} />
                  <span>{t.cart.proceedToOrder}</span>
                </button>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="inline-flex min-h-[38px] w-full items-center justify-center rounded-lg text-xs font-medium text-[#6B6760] hover:text-[#141413]"
                >
                  {t.cart.clearCart}
                </button>
              </div>
            ) : (
              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="submit"
                  form="online-checkout-form"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#141413] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2B2A28] disabled:opacity-60"
                >
                  <CreditCard className="h-4 w-4" strokeWidth={1.75} />
                  <span>
                    {isSubmitting ? t.checkout.submittingLabel : t.checkout.submitOnline}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsappSubmit}
                  disabled={isSubmitting}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1E6B45] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#175536] disabled:opacity-60"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.checkout.submitWhatsapp}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
