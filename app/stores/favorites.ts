import { defineStore } from 'pinia';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import type { ApiResponse, Product } from '~/types';

const FAVORITES_STORAGE_KEY = 'zare_favorites_v1';

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    favoriteIds: [] as string[],
    products: [] as Product[],
    loading: false,
    hydrated: false,
  }),

  getters: {
    count(state): number {
      return state.favoriteIds.length;
    },
    isFavorite: (state) => {
      return (productId: string): boolean => state.favoriteIds.includes(productId);
    },
  },

  actions: {
    hydrateFromStorage(): void {
      if (!import.meta.client || this.hydrated) return;
      try {
        const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as unknown;
          if (Array.isArray(parsed)) {
            this.favoriteIds = parsed.filter((id): id is string => typeof id === 'string');
          }
        }
      } catch {
        // Ignore invalid localStorage
      }
      this.hydrated = true;
    },

    persist(): void {
      if (!import.meta.client) return;
      try {
        window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(this.favoriteIds));
      } catch {
        // Ignore quota errors
      }
    },

    async syncWithFirestore(uid: string | null): Promise<void> {
      if (!import.meta.client || !uid) return;
      const { $firebase } = useNuxtApp();
      if (!$firebase?.isConfigured || !$firebase.db) return;

      try {
        await setDoc(
          doc($firebase.db, 'favorites', uid),
          {
            uid,
            productIds: this.favoriteIds,
            updatedAt: new Date().toISOString(),
          },
          { merge: true },
        );
      } catch {
        // Ignore offline errors
      }
    },

    async loadFromFirestore(uid: string): Promise<void> {
      if (!import.meta.client) return;
      const { $firebase } = useNuxtApp();
      if (!$firebase?.isConfigured || !$firebase.db) return;

      try {
        const snap = await getDoc(doc($firebase.db, 'favorites', uid));
        if (snap.exists()) {
          const data = snap.data() as { productIds?: string[] };
          if (Array.isArray(data.productIds)) {
            const merged = new Set([...this.favoriteIds, ...data.productIds]);
            this.favoriteIds = Array.from(merged);
            this.persist();
          }
        }
      } catch {
        // Ignore Firestore errors
      }
    },

    toggleFavorite(productId: string, uid: string | null = null): boolean {
      const exists = this.favoriteIds.includes(productId);
      if (exists) {
        this.favoriteIds = this.favoriteIds.filter((id) => id !== productId);
        this.products = this.products.filter((p) => p.id !== productId);
      } else {
        this.favoriteIds = [productId, ...this.favoriteIds];
      }
      this.persist();
      void this.syncWithFirestore(uid);
      return !exists;
    },

    async fetchFavoriteProducts(): Promise<void> {
      if (this.favoriteIds.length === 0) {
        this.products = [];
        return;
      }
      this.loading = true;
      const config = useRuntimeConfig();
      const apiBase = String(config.public.apiBase);

      try {
        const results = await Promise.all(
          this.favoriteIds.map((id) =>
            $fetch<ApiResponse<Product>>(`${apiBase}/products/${id}`)
              .then((res) => res.data)
              .catch(() => null),
          ),
        );
        this.products = results.filter((p): p is Product => p !== null);
      } finally {
        this.loading = false;
      }
    },
  },
});
