import { storeToRefs } from 'pinia';
import type { Product, ProductSize, ShippingMethodId } from '~/types';
import { useAuthStore } from '~/stores/auth';
import { useCartStore } from '~/stores/cart';
import { useUiStore } from '~/stores/ui';

export function useCart() {
  const cartStore = useCartStore();
  const authStore = useAuthStore();
  const uiStore = useUiStore();
  const toast = useToast();

  const { items, promoCode, shippingMethod, itemCount, isEmpty, summary } = storeToRefs(cartStore);

  async function addToCart(
    product: Product,
    colorName: string,
    size: ProductSize,
    quantity = 1,
    openDrawer = true,
  ): Promise<void> {
    await cartStore.addItem(product, colorName, size, quantity, authStore.uid);
    toast.success('Sepete eklendi', `${product.title} (${size})`);
    if (openDrawer) {
      uiStore.openMiniCart();
    }
  }

  async function updateItemQuantity(itemId: string, quantity: number): Promise<void> {
    await cartStore.updateQuantity(itemId, quantity, authStore.uid);
  }

  async function removeFromCart(itemId: string): Promise<void> {
    await cartStore.removeItem(itemId, authStore.uid);
    toast.info('Ürün sepetten çıkarıldı');
  }

  function applyPromo(code: string): boolean {
    const res = cartStore.applyPromoCode(code);
    if (res.valid) {
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
    return res.valid;
  }

  function setShipping(method: ShippingMethodId): void {
    cartStore.setShippingMethod(method);
  }

  async function clearAll(): Promise<void> {
    await cartStore.clearCart(authStore.uid);
  }

  return {
    items,
    promoCode,
    shippingMethod,
    itemCount,
    isEmpty,
    summary,
    addToCart,
    updateItemQuantity,
    removeFromCart,
    applyPromo,
    setShipping,
    clearAll,
  };
}
