/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { CartDrawer, DrawerStep } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CategoryShowcase } from './components/CategoryShowcase';
import { ChatBotWidget } from './components/ChatBotWidget';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoAndFaqSection } from './components/InfoAndFaqSection';
import { ProductDetailSheet } from './components/ProductDetailSheet';
import { PRODUCTS } from './data/products';
import { translations } from './data/translations';
import {
  CartItem,
  CategoryId,
  Language,
  PriceRangeId,
  Product,
  SortOption,
} from './types/store';

const STORAGE_LANG_KEY = 'qadam_lang_v1';
const STORAGE_CART_KEY = 'qadam_cart_v1';

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'ky' || saved === 'ru') {
      return saved;
    }
  } catch {
    // Ignore storage access issues
  }
  return 'ky';
}

function readInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item): item is CartItem =>
          item &&
          typeof item.productId === 'string' &&
          typeof item.size === 'number' &&
          typeof item.quantity === 'number' &&
          item.quantity > 0
      );
    }
  } catch {
    // Ignore malformed JSON
  }
  return [];
}

export default function App() {
  const [lang, setLang] = useState<Language>(readInitialLanguage);
  const [cart, setCart] = useState<CartItem[]>(readInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartStep, setCartStep] = useState<DrawerStep>('cart');
  const [selectedProduct, setSelectedProduct] = useState<{
    product: Product;
    size: number;
  } | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [selectedSize, setSelectedSize] = useState<number | 'all'>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<PriceRangeId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const t = translations[lang];

  // Persist language selection and update document lang attribute
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  // Persist cart items
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  const allSizes = useMemo(() => {
    const sizeSet = new Set<number>();
    PRODUCTS.forEach((product) => {
      product.sizes.forEach((size) => sizeSet.add(size));
    });
    return Array.from(sizeSet).sort((a, b) => a - b);
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      if (selectedSize !== 'all' && !product.sizes.includes(selectedSize)) {
        return false;
      }

      if (selectedPriceRange === 'under_4500' && product.price >= 4500) {
        return false;
      }
      if (
        selectedPriceRange === '4500_7000' &&
        (product.price < 4500 || product.price > 7000)
      ) {
        return false;
      }
      if (selectedPriceRange === 'over_7000' && product.price <= 7000) {
        return false;
      }

      if (query.length > 0) {
        const haystack = [
          product.name.ky,
          product.name.ru,
          product.subtitle.ky,
          product.subtitle.ru,
          product.material.ky,
          product.material.ru,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });

    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [searchQuery, selectedCategory, selectedSize, selectedPriceRange, sortBy]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (productId: string, size: number) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === productId && item.size === size
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prev, { productId, size, quantity: 1 }];
    });
  };

  const handleBuyOnline = (productId: string, size: number) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === productId && item.size === size
      );
      if (existingIndex >= 0) {
        return prev;
      }
      return [...prev, { productId, size, quantity: 1 }];
    });
    setCartStep('checkout');
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: string, size: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.size === size) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: number) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedSize('all');
    setSelectedPriceRange('all');
    setSortBy('featured');
  };

  const handleSelectCategoryFromShowcase = (category: CategoryId) => {
    setSelectedCategory(category);
    setSelectedSize('all');
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFocusSearch = () => {
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 250);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F2] text-[#181615]">
      <Header
        lang={lang}
        onChangeLang={setLang}
        cartCount={cartCount}
        onOpenCart={() => {
          setCartStep('cart');
          setCartOpen(true);
        }}
        onFocusSearch={handleFocusSearch}
        t={t}
      />

      <main className="flex-1">
        <Hero t={t} />

        <CategoryShowcase
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategoryFromShowcase}
          products={PRODUCTS}
          t={t}
        />

        <CatalogSection
          products={filteredProducts}
          allSizes={allSizes}
          lang={lang}
          t={t}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedSize={selectedSize}
          onSizeChange={setSelectedSize}
          selectedPriceRange={selectedPriceRange}
          onPriceRangeChange={setSelectedPriceRange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onClearFilters={handleClearFilters}
          onSelectProduct={(product, size) => setSelectedProduct({ product, size })}
          onAddToCart={handleAddToCart}
          onBuyOnline={handleBuyOnline}
          searchInputRef={searchInputRef}
        />

        <InfoAndFaqSection lang={lang} t={t} />
      </main>

      <Footer lang={lang} onChangeLang={setLang} t={t} />

      <ProductDetailSheet
        product={selectedProduct?.product ?? null}
        initialSize={selectedProduct?.size}
        onClose={() => setSelectedProduct(null)}
        lang={lang}
        t={t}
        onAddToCart={handleAddToCart}
        onBuyOnline={handleBuyOnline}
      />

      <CartDrawer
        isOpen={cartOpen}
        step={cartStep}
        onStepChange={setCartStep}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        products={PRODUCTS}
        lang={lang}
        t={t}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ChatBotWidget lang={lang} t={t} />
    </div>
  );
}
