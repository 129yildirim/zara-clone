import { defineStore } from 'pinia';
import type {
  ApiResponse,
  Banner,
  Brand,
  Campaign,
  Category,
} from '~/types';

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    categories: [] as Category[],
    brands: [] as Brand[],
    campaigns: [] as Campaign[],
    banners: [] as Banner[],
    loaded: false,
    loading: false,
    error: null as string | null,
  }),

  getters: {
    womanCategories(state): Category[] {
      return state.categories.filter((c) => c.gender === 'woman');
    },
    manCategories(state): Category[] {
      return state.categories.filter((c) => c.gender === 'man');
    },
    unisexAndKidsCategories(state): Category[] {
      return state.categories.filter((c) => c.gender === 'unisex' || c.gender === 'kids');
    },
    heroBanners(state): Banner[] {
      return state.banners.filter((b) => b.placement === 'hero');
    },
    editorialBanners(state): Banner[] {
      return state.banners.filter((b) => b.placement === 'editorial');
    },
    stripBanner(state): Banner | null {
      return state.banners.find((b) => b.placement === 'strip') ?? null;
    },
  },

  actions: {
    async fetchNavigationData(force = false): Promise<void> {
      if (this.loaded && !force) return;
      this.loading = true;
      this.error = null;
      const config = useRuntimeConfig();
      const apiBase = String(config.public.apiBase);

      try {
        const [catRes, brandRes, bannerRes] = await Promise.all([
          $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`),
          $fetch<ApiResponse<Brand[]>>(`${apiBase}/brands`),
          $fetch<ApiResponse<Banner[]>>(`${apiBase}/banners`),
        ]);
        this.categories = catRes.data;
        this.brands = brandRes.data;
        this.banners = bannerRes.data;
        this.loaded = true;
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Katalog verisi yüklenemedi.';
      } finally {
        this.loading = false;
      }
    },

    async fetchCampaigns(): Promise<Campaign[]> {
      const config = useRuntimeConfig();
      const apiBase = String(config.public.apiBase);
      const res = await $fetch<ApiResponse<Campaign[]>>(`${apiBase}/campaigns`);
      this.campaigns = res.data;
      return res.data;
    },
  },
});
