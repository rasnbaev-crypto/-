/**
 * ============================================================================
 * ДҮКӨНДҮН ЖӨНДӨӨЛӨРҮ / НАСТРОЙКИ МАГАЗИНА
 * ============================================================================
 * Instagram жана WhatsApp шилтемелерин ушул жерден оңой өзгөртө аласыз.
 * Вы можете легко изменить ссылки на Instagram и WhatsApp здесь.
 */

export const STORE_NAME = 'IZIM';

// Instagram баракчаңыздын толук шилтемесин жазыңыз
export const INSTAGRAM_URL = 'https://instagram.com/your_shop';

// WhatsApp номерин эл аралык форматта, «+» белгисиз жазыңыз (мисалы: "996700123456")
export const WHATSAPP_NUMBER = '996XXXXXXXXX';

export const STORE_PHONE_DISPLAY = '+996 (700) 000-000';
export const STORE_ADDRESS = {
  ky: 'Бишкек ш., Чүй пр., 142 (Дүйшөмбү–Жекшемби, 10:00–21:00)',
  ru: 'г. Бишкек, пр. Чуй, 142 (Пн–Вс, 10:00–21:00)',
};

/**
 * WhatsApp номерин тазалап, wa.me шилтемесин түзүүчү жардамчы функция.
 * Очищает номер от лишних символов и формирует корректную ссылку wa.me.
 */
export function getWhatsAppUrl(message?: string): string {
  const sanitized = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
  const targetNumber = sanitized.length > 0 ? sanitized : WHATSAPP_NUMBER.replace(/^\+/, '');
  const baseUrl = `https://wa.me/${targetNumber}`;

  if (message && message.trim().length > 0) {
    return `${baseUrl}?text=${encodeURIComponent(message)}`;
  }
  return baseUrl;
}
