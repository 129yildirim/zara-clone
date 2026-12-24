<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import type { PaginatedResponse, Product, ProductFilterParams } from '~/types';
import { useUiStore } from '~/stores/ui';

const route = useRoute();
const router = useRouter();
const config = useRuntimeConfig();
const apiBase = String(config.public.apiBase);
const uiStore = useUiStore();

const searchInput = ref(typeof route.query.q === 'string' ? route.query.q : '');

const filters = reactive<ProductFilterParams>({
  search: searchInput.value || undefined,
  sort: (typeof route.query.sort === 'string' ? route.query.sort : 'featured') as ProductFilterParams['sort'],
  isNew: route.query.isNew === 'true' ? true : undefined,
  onSale: route.query.onSale === 'true' ? true : undefined,
  page: 1,
  limit: 12,
});

const { data: res, pending, error, refresh } = await useAsyncData(
  () => `search-results-${JSON.stringify(filters)}`,
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/search`, {
      query: {
        ...(filters.search ? { q: filters.search } : {}),
        sort: filters.sort,
        page: filters.page,
        limit: filters.limit,
        ...(filters.size ? { size: filters.size } : {}),
        ...(filters.color ? { color: filters.color } : {}),
        ...(filters.isNew ? { isNew: true } : {}),
        ...(filters.onSale ? { onSale: true } : {}),
      },
    }),
);

watch(
  () => route.query.q,
  (q) => {
    const val = typeof q === 'string' ? q : '';
    searchInput.value = val;
    filters.search = val || undefined;
    filters.page = 1;
    void refresh();
  },
);

watch(
  filters,
  () => {
    void refresh();
  },
  { deep: true },
);

function submitSearch(q: string): void {
  const trimmed = q.trim();
  filters.search = trimmed || undefined;
  filters.page = 1;
  void router.replace({ query: trimmed ? { q: trimmed } : {} });
}

function updateFilters(patch: Partial<ProductFilterParams>): void {
  Object.assign(filters, patch);
}

function resetFilters(): void {
  searchInput.value = '';
  filters.search = undefined;
  filters.sort = 'featured';
  filters.size = undefined;
  filters.color = undefined;
  filters.isNew = undefined;
  filters.onSale = undefined;
  filters.page = 1;
}

useSeoMeta({
  title: () => (filters.search ? `Arama: ${filters.search}` : 'Katalog Araması'),
  description: 'ZARÉ katalog araması: kaban, blazer, elbise, triko ve aksesuarlar.',
});
</script>

<template>
  <div class="z-container z-search-page">
    <AppBreadcrumb :items="[{ label: 'ARAMA' }]" />

    <header class="z-search-page__head">
      <h1 class="z-heading-display z-search-page__title">KATALOG ARAMASI</h1>
      <SearchBar v-model="searchInput" @submit="submitSearch" @clear="submitSearch('')" />
      <div class="z-search-page__meta">
        <span v-if="res?.meta">{{ res.meta.total }} SONUÇ BULUNDU</span>
        <AppButton
          variant="secondary"
          size="sm"
          class="z-search-page__mobile-filter"
          @click="uiStore.openMobileFilter()"
        >
          <AppIcon name="sliders" :size="14" />
          FİLTRELE
        </AppButton>
      </div>
    </header>

    <div class="z-search-page__layout">
      <FilterSidebar :filters="filters" @update="updateFilters" @reset="resetFilters" />
      <div class="z-search-page__content">
        <ProductGrid
          :products="res?.data ?? []"
          :loading="pending"
          :error="error ? 'Arama sonuçları alınamadı.' : null"
          :columns="3"
          @retry="() => refresh()"
          @reset-filters="resetFilters"
        />
        <AppPagination
          v-if="res?.meta"
          :page="res.meta.page"
          :total-pages="res.meta.totalPages"
          @change="updateFilters({ page: $event })"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.z-search-page {
  padding-bottom: 48px;
}

.z-search-page__head {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 28px;
}

.z-search-page__title {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
}

.z-search-page__meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  color: var(--color-muted);
}

@media (min-width: 1024px) {
  .z-search-page__mobile-filter {
    display: none;
  }
}

.z-search-page__layout {
  display: flex;
  gap: 36px;
  align-items: flex-start;
}

.z-search-page__content {
  flex: 1;
  min-width: 0;
}
</style>
