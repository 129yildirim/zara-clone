import { defineStore } from 'pinia';
import type { Address, ToastMessage } from '~/types';

export type AuthModalMode = 'login' | 'register' | 'forgot';

export const useUiStore = defineStore('ui', {
  state: () => ({
    miniCartOpen: false,
    mobileMenuOpen: false,
    searchOverlayOpen: false,
    mobileFilterOpen: false,
    authModalOpen: false,
    authModalMode: 'login' as AuthModalMode,
    quickViewProductId: null as string | null,
    addressModalOpen: false,
    editingAddress: null as Address | null,
    toasts: [] as ToastMessage[],
  }),

  getters: {
    hasAnyOverlayOpen(state): boolean {
      return (
        state.miniCartOpen ||
        state.mobileMenuOpen ||
        state.searchOverlayOpen ||
        state.mobileFilterOpen ||
        state.authModalOpen ||
        Boolean(state.quickViewProductId) ||
        state.addressModalOpen
      );
    },
  },

  actions: {
    openMiniCart(): void {
      this.closeAllOverlays();
      this.miniCartOpen = true;
    },
    closeMiniCart(): void {
      this.miniCartOpen = false;
    },
    openMobileMenu(): void {
      this.closeAllOverlays();
      this.mobileMenuOpen = true;
    },
    closeMobileMenu(): void {
      this.mobileMenuOpen = false;
    },
    openSearchOverlay(): void {
      this.closeAllOverlays();
      this.searchOverlayOpen = true;
    },
    closeSearchOverlay(): void {
      this.searchOverlayOpen = false;
    },
    openMobileFilter(): void {
      this.mobileFilterOpen = true;
    },
    closeMobileFilter(): void {
      this.mobileFilterOpen = false;
    },
    openAuthModal(mode: AuthModalMode = 'login'): void {
      this.closeAllOverlays();
      this.authModalMode = mode;
      this.authModalOpen = true;
    },
    closeAuthModal(): void {
      this.authModalOpen = false;
    },
    openQuickView(productId: string): void {
      this.quickViewProductId = productId;
    },
    closeQuickView(): void {
      this.quickViewProductId = null;
    },
    openAddressModal(address: Address | null = null): void {
      this.editingAddress = address;
      this.addressModalOpen = true;
    },
    closeAddressModal(): void {
      this.editingAddress = null;
      this.addressModalOpen = false;
    },
    closeAllOverlays(): void {
      this.miniCartOpen = false;
      this.mobileMenuOpen = false;
      this.searchOverlayOpen = false;
      this.mobileFilterOpen = false;
      this.authModalOpen = false;
      this.quickViewProductId = null;
      this.addressModalOpen = false;
      this.editingAddress = null;
    },
    pushToast(payload: Omit<ToastMessage, 'id'>): string {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const toast: ToastMessage = {
        id,
        durationMs: 3600,
        ...payload,
      };
      this.toasts.push(toast);

      if (import.meta.client) {
        window.setTimeout(() => {
          this.removeToast(id);
        }, toast.durationMs);
      }
      return id;
    },
    removeToast(id: string): void {
      this.toasts = this.toasts.filter((t) => t.id !== id);
    },
  },
});
