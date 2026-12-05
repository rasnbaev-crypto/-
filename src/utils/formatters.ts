import { TranslationDictionary } from '../data/translations';
import { CartItem, OrderFormData, Product } from '../types/store';

export function formatSom(amount: number, currencyLabel: string): string {
  const formatted = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} ${currencyLabel}`;
}

export function buildOrderWhatsAppMessage(
  cartItems: CartItem[],
  products: Product[],
  form: OrderFormData,
  lang: 'ky' | 'ru',
  t: TranslationDictionary
): string {
  const tpl = t.whatsappTemplates;
  const currency = t.catalog.card.currency;

  const lines: string[] = [tpl.newOrderHeader, '', tpl.itemsHeader];

  let total = 0;

  cartItems.forEach((item, index) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return;
    const lineTotal = product.price * item.quantity;
    total += lineTotal;
    lines.push(
      `${index + 1}. ${product.name[lang]} — ${tpl.sizeLabel}: ${item.size}, ${tpl.qtyLabel}: ${item.quantity} (${formatSom(lineTotal, currency)})`
    );
  });

  lines.push('');
  lines.push(`${tpl.totalLabel}: ${formatSom(total, currency)}`);
  lines.push('');
  lines.push(tpl.customerHeader);
  lines.push(`${tpl.nameLabel}: ${form.fullName.trim()}`);
  lines.push(`${tpl.phoneLabel}: ${form.phone.trim()}`);
  lines.push(`${tpl.addressLabel}: ${form.address.trim()}`);
  lines.push(`${tpl.paymentLabel}: ${t.checkout.paymentMethods[form.paymentMethod]}`);

  if (form.comment.trim().length > 0) {
    lines.push(`${tpl.commentLabel}: ${form.comment.trim()}`);
  }

  return lines.join('\n');
}
