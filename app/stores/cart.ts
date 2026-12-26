import { defineStore } from 'pinia';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import type { CartItem, CartSummary, Product, ProductSize, ShippingMethodId } from '~/types';
import { buildCartItemId } from '~/utils/formatters';

const CART_STORAGE_KEY = 'zare_cart_v1';
const FREE_SHIPPING_THRESHOLD = 3000;

const SHIPPING_PRICES: Record<ShippingMethodId, number> = {
  standard: 99,
  express: 199,
  store_pickup: 0,
};

const PROMO_CODES: Record<string, number> = {
  ZARE10: 0.1,
  STUDIO20: 0.2,
};

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
    promoCode: '' as string,
    promoDiscountRate: 0,
    shippingMethod: 'standard' as ShippingMethodId,
    hydrated: false,
  }),

  getters: {
    itemCount(state): number {
      return state.items.reduce((sum, item) => sum + item.quantity, 0);
    },
    isEmpty(state): boolean {
      return state.items.length === 0;
    },
    summary(state): CartSummary {
      const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const discount = Math.round(subtotal * state.promoDiscountRate);
      const afterDiscount = Math.max(0, subtotal - discount);
      const baseShipping = SHIPPING_PRICES[state.shippingMethod] ?? 99;
      const shipping =
        afterDiscount === 0 ||
        state.shippingMethod === 'store_pickup' ||
        (state.shippingMethod === 'standard' && afterDiscount >= FREE_SHIPPING_THRESHOLD)
          ? 0
          : baseShipping;

      return {
        itemCount: state.items.reduce((sum, item) => sum + item.quantity, 0),
        subtotal,
        discount,
        shipping,
        total: afterDiscount + shipping,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        remainingForFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount),
      };
    },
  },

  actions: {
    hydrateFromStorage(): void {
      if (!import.meta.client || this.hydrated) return;
      try {
        const raw = window.localStorage.getItem(CART_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as {
            items?: CartItem[];
            promoCode?: string;
            promoDiscountRate?: number;
          };
          if (Array.isArray(parsed.items)) {
            this.items = parsed.items;
          }
          if (typeof parsed.promoCode === 'string') {
            this.promoCode = parsed.promoCode;
            this.promoDiscountRate = Number(parsed.promoDiscountRate ?? 0);
          }
        }
      } catch {
        // Ignore malformed localStorage
      }
      this.hydrated = true;
    },

    persist(): void {
      if (!import.meta.client) return;
      try {
        window.localStorage.setItem(
          CART_STORAGE_KEY,
          JSON.stringify({
            items: this.items,
            promoCode: this.promoCode,
            promoDiscountRate: this.promoDiscountRate,
          }),
        );
      } catch {
        // Ignore storage quota errors
      }
    },

    async syncWithFirestore(uid: string | null): Promise<void> {
      if (!import.meta.client || !uid) return;
      const { $firebase } = useNuxtApp();
      if (!$firebase?.isConfigured || !$firebase.db) return;

      await setDoc(doc($firebase.db, 'carts', uid), {
        uid,
        items: this.items,
        promoCode: this.promoCode,
        updatedAt: new Date().toISOString(),
      }, { merge: true });
    },

    async loadFromFirestore(uid: string): Promise<void> {
      if (!import.meta.client) return;
      const { $firebase } = useNuxtApp();
      if (!$firebase?.isConfigured || !$firebase.db) return;

      const snap = await getDoc(doc($firebase.db, 'carts', uid));
      if (snap.exists()) {
        const data = snap.data() as { items?: CartItem[]; promoCode?: string };
        this.items = Array.isArray(data.items) ? data.items : [];
        this.promoCode = data.promoCode ?? '';
        this.promoDiscountRate = this.promoCode ? (PROMO_CODES[this.promoCode] ?? 0) : 0;
      } else {
        await this.syncWithFirestore(uid);
      }
    },

    async addItem(
      product: Product,
      colorName: string,
      size: ProductSize,
      quantity = 1,
      uid: string | null = null,
    ): Promise<void> {
      const color =
        product.colors.find((c) => c.name === colorName) ?? product.colors[0];
      const variant = product.variants.find(
        (v) => v.colorName === (color?.name ?? colorName) && v.size === size,
      );
      const maxStock = variant ? Math.max(1, variant.stock) : 10;
      const itemId = buildCartItemId(product.id, color?.name ?? colorName, size);

      const existing = this.items.find((i) => i.id === itemId);
      if (existing) {
        existing.quantity = Math.min(maxStock, existing.quantity + quantity);
      } else {
        this.items.push({
          id: itemId,
          productId: product.id,
          slug: product.slug,
          referenceCode: product.referenceCode,
          title: product.title,
          image: color?.image ?? product.images[0] ?? '/images/editorial/woman-coat-01.jpg',
          price: product.price,
          ...(product.originalPrice ? { originalPrice: product.originalPrice } : {}),
          colorName: color?.name ?? colorName,
          colorHex: color?.hex ?? '#141414',
          size,
          quantity: Math.min(maxStock, Math.max(1, quantity)),
          maxStock,
        });
      }

      if (uid) await this.syncWithFirestore(uid);
      else this.persist();
    },

    async updateQuantity(itemId: string, quantity: number, uid: string | null = null): Promise<void> {
      const target = this.items.find((i) => i.id === itemId);
      if (!target) return;
      if (quantity <= 0) {
        await this.removeItem(itemId, uid);
        return;
      }
      target.quantity = Math.min(target.maxStock, quantity);
      if (uid) await this.syncWithFirestore(uid);
      else this.persist();
    },

    async removeItem(itemId: string, uid: string | null = null): Promise<void> {
      this.items = this.items.filter((i) => i.id !== itemId);
      if (uid) await this.syncWithFirestore(uid);
      else this.persist();
    },

    applyPromoCode(code: string): { valid: boolean; message: string } {
      const normalized = code.trim().toUpperCase();
      if (!normalized) {
        this.promoCode = '';
        this.promoDiscountRate = 0;
        this.persist();
        return { valid: true, message: 'Promosyon kodu kaldırıldı.' };
      }
      const rate = PROMO_CODES[normalized];
      if (!rate) {
        return { valid: false, message: 'Geçersiz promosyon kodu. (Örn: ZARE10, STUDIO20)' };
      }
      this.promoCode = normalized;
      this.promoDiscountRate = rate;
      this.persist();
      return { valid: true, message: `${normalized} uygulandı (%${Math.round(rate * 100)} indirim).` };
    },

    setShippingMethod(method: ShippingMethodId): void {
      this.shippingMethod = method;
    },

    async clearCart(uid: string | null = null): Promise<void> {
      this.items = [];
      this.promoCode = '';
      this.promoDiscountRate = 0;
      if (uid) await this.syncWithFirestore(uid);
      else this.persist();
    },
  },
});
