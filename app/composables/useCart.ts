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

  function addToCart(
    product: Product,
    colorName: string,
    size: ProductSize,
    quantity = 1,
    openDrawer = true,
  ): void {
    cartStore.addItem(product, colorName, size, quantity, authStore.uid);
    toast.success('Sepete eklendi', `${product.title} (${size})`);
    if (openDrawer) {
      uiStore.openMiniCart();
    }
  }

  function updateItemQuantity(itemId: string, quantity: number): void {
    cartStore.updateQuantity(itemId, quantity, authStore.uid);
  }

  function removeFromCart(itemId: string): void {
    cartStore.removeItem(itemId, authStore.uid);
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

  function clearAll(): void {
    cartStore.clearCart(authStore.uid);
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
