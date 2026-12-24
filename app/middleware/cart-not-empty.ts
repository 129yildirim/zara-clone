import { useCartStore } from '~/stores/cart';

export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return;
  const cartStore = useCartStore();
  cartStore.hydrateFromStorage();
  if (cartStore.isEmpty) {
    return navigateTo('/cart');
  }
});
