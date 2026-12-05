import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { STORE_ADDRESS, STORE_NAME, STORE_PHONE_DISPLAY } from './src/config/storeConfig.ts';
import { PRODUCTS } from './src/data/products.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface IncomingMessage {
  role: 'user' | 'assistant';
  text: string;
}

function buildCatalogContext(): string {
  return PRODUCTS.map(
    (p) =>
      `- ${p.name.ky} (${p.category}): ${p.subtitle.ky} / ${p.subtitle.ru}. Баасы/Цена: ${p.price} сом. Өлчөмдөр/Размеры: EU ${p.sizes.join(', ')}. Материал: ${p.material.ky} / ${p.material.ru}.`
  ).join('\n');
}

function buildSystemInstruction(lang: 'ky' | 'ru'): string {
  const catalogSummary = buildCatalogContext();
  const preferredLangText =
    lang === 'ru'
      ? 'Отвечай по умолчанию на русском языке, но если клиент пишет на кыргызском — отвечай на кыргызском.'
      : 'Демейки тил катары кыргызча жооп бер, бирок кардар орусча жазса — орусча жооп бер.';

  return [
    `Сен ${STORE_NAME} бут кийим онлайн дүкөнүнүн сылык, так жана пайдалуу онлайн-кеңешчисисиң (онлайн-консультант обувного магазина).`,
    preferredLangText,
    'Жоопторду кыска, түшүнүктүү жана достук маанайда бер (2–4 сүйлөм, керек болсо тизме түрүндө).',
    'Дүкөндөгү товарлар (Каталог):',
    catalogSummary,
    'Жеткирүү жана шарттар / Доставка и условия:',
    `- Дарек / Адрес: ${STORE_ADDRESS.ky} | ${STORE_ADDRESS.ru}. Телефон: ${STORE_PHONE_DISPLAY}.`,
    '- Бишкек шаары боюнча жеткирүү: буйрутма күнү 2–4 саатта, кийип көрүүгө 15 мүнөт бар (примерка перед оплатой).',
    '- Аймактарга (Ош, Жалал-Абад, Каракол, Нарын, Талас, Баткен) 1–3 жумушчу күндө жеткирилет.',
    '- Кайтаруу/алмаштыруу: 14 күн ичинде, бут кийим көчөдө кийилбеген жана кутучасы сакталган болсо.',
    '- Төлөм ыкмалары: Курьерге накталай, MBank / Элсом / О!Деньги QR же банк картасы.',
    '- Буйрутма берүү үчүн кардарга каталогдон өлчөмүн тандап «Себетке кошуу / Добавить в корзину» баскычын басууну же WhatsApp аркылуу байланышууну сунушта.',
    '- Эгер каталогдо жок модель суралса, чынчыл айт жана WhatsApp аркылуу менеджерден тактоону сунушта.',
  ].join('\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error: 'GEMINI_API_KEY is not configured on the server.',
      });
      return;
    }

    const body = req.body as { messages?: IncomingMessage[]; lang?: 'ky' | 'ru' };
    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const lang: 'ky' | 'ru' = body?.lang === 'ru' ? 'ru' : 'ky';

    const sanitizedMessages = rawMessages
      .filter(
        (m): m is IncomingMessage =>
          Boolean(m) &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0
      )
      .slice(-16);

    if (sanitizedMessages.length === 0) {
      res.status(400).json({ error: 'Message list cannot be empty.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = sanitizedMessages.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.text.trim() }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: buildSystemInstruction(lang),
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({ error: 'Empty response from assistant model.' });
        return;
      }

      res.json({ reply: replyText });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown upstream error';
      res.status(502).json({ error: message });
    }
  });

  app.post('/api/orders', (req: Request, res: Response) => {
    const body = req.body as {
      items?: Array<{ productId?: string; size?: number; quantity?: number }>;
      customer?: {
        fullName?: string;
        phone?: string;
        address?: string;
        paymentMethod?: string;
        comment?: string;
      };
    };

    const rawItems = Array.isArray(body?.items) ? body.items : [];
    const customer = body?.customer;

    if (rawItems.length === 0) {
      res.status(400).json({ error: 'Order must contain at least one item.' });
      return;
    }

    const fullName = typeof customer?.fullName === 'string' ? customer.fullName.trim() : '';
    const phone = typeof customer?.phone === 'string' ? customer.phone.trim() : '';
    const address = typeof customer?.address === 'string' ? customer.address.trim() : '';
    const paymentMethod = customer?.paymentMethod;
    const comment = typeof customer?.comment === 'string' ? customer.comment.trim() : '';

    if (!fullName || !phone || !address) {
      res.status(400).json({ error: 'Customer name, phone, and address are required.' });
      return;
    }

    if (phone.replace(/\D/g, '').length < 9) {
      res.status(400).json({ error: 'Invalid phone number.' });
      return;
    }

    if (paymentMethod !== 'cash' && paymentMethod !== 'qr' && paymentMethod !== 'card') {
      res.status(400).json({ error: 'Invalid payment method.' });
      return;
    }

    let totalAmount = 0;
    const verifiedItems: Array<{
      productId: string;
      name: { ky: string; ru: string };
      size: number;
      quantity: number;
      unitPrice: number;
      lineTotal: number;
    }> = [];

    for (const rawItem of rawItems) {
      const product = PRODUCTS.find((p) => p.id === rawItem?.productId);
      const size = Number(rawItem?.size);
      const quantity = Number(rawItem?.quantity);

      if (
        !product ||
        !Number.isInteger(size) ||
        !product.sizes.includes(size) ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 20
      ) {
        res.status(400).json({ error: 'Invalid product, size, or quantity in order.' });
        return;
      }

      const lineTotal = product.price * quantity;
      totalAmount += lineTotal;
      verifiedItems.push({
        productId: product.id,
        name: product.name,
        size,
        quantity,
        unitPrice: product.price,
        lineTotal,
      });
    }

    const orderId = `QDM-${Math.floor(10000 + Math.random() * 90000)}`;

    res.status(201).json({
      orderId,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      totalAmount,
      items: verifiedItems,
      customer: {
        fullName,
        phone,
        address,
        paymentMethod,
        comment,
      },
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
