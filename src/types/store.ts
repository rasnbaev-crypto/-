export type Language = 'ky' | 'ru';

export type CategoryId = 'all' | 'men' | 'women' | 'kids' | 'sport';

export type PriceRangeId = 'all' | 'under_4500' | '4500_7000' | 'over_7000';

export type SortOption = 'featured' | 'price_asc' | 'price_desc';

export type PaymentMethod = 'cash' | 'qr' | 'card';

export interface ProductGalleryItem {
  image: string;
  caption: Record<Language, string>;
}

export interface ProductSpec {
  label: Record<Language, string>;
  value: Record<Language, string>;
}

export interface ProductSizeRow {
  eu: number;
  cm: string;
}

export interface Product {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  material: Record<Language, string>;
  price: number;
  sizes: number[];
  image: string;
  inStock: boolean;
  tag?: Record<Language, string>;
  description: Record<Language, string>;
  specs: ProductSpec[];
  sizeChart: ProductSizeRow[];
  gallery: ProductGalleryItem[];
}

export interface CartItem {
  productId: string;
  size: number;
  quantity: number;
}

export interface OrderFormData {
  fullName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  comment: string;
}
