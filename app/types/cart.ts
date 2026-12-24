import type { ProductSize } from './product';

export interface CartItem {
  id: string; // `${productId}__${colorName}__${size}`
  productId: string;
  slug: string;
  referenceCode: string;
  title: string;
  image: string;
  price: number;
  originalPrice?: number;
  colorName: string;
  colorHex: string;
  size: ProductSize;
  quantity: number;
  maxStock: number;
}

export interface CartSummary {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  freeShippingThreshold: number;
  remainingForFreeShipping: number;
}
