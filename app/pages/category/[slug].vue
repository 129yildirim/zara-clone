<script setup lang="ts">
import { computed, reactive, watch } from 'vue';
import type { ApiResponse, Brand, Category, PaginatedResponse, Product, ProductFilterParams } from '~/types';
import { useUiStore } from '~/stores/ui';

const route = useRoute();
const config = useRuntimeConfig();
const apiBase = String(config.public.apiBase);
const uiStore = useUiStore();

const slug = computed(() => String(route.params.slug ?? ''));

const filters = reactive<ProductFilterParams>({
  sort: 'featured',
  page: 1,
  limit: 12,
});

const { data: catData } = await useAsyncData(
  () => `category-meta-${slug.value}`,
  () => $fetch<ApiResponse<Category>>(`${apiBase}/categories/${slug.value}`).then((r) => r.data).catch(() => null),
  { watch: [slug] },
);

const { data: brandsData } = await useAsyncData(
  'all-brands-for-filter',
  () => $fetch<ApiResponse<Brand[]>>(`${apiBase}/brands`).then((r) => r.data).catch(() => [] as Brand[]),
);

const { data: productsRes, pending, error, refresh } = await useAsyncData(
  () => `category-products-${slug.value}-${JSON.stringify(filters)}`,
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/categories/${slug.value}/products`, {
      query: {
        sort: filters.sort,
        page: filters.page,
        limit: filters.limit,
        ...(filters.size ? { size: filters.size } : {}),
        ...(filters.color ? { color: filters.color } : {}),
        ...(filters.brand ? { brand: filters.brand } : {}),
        ...(filters.isNew ? { isNew: true } : {}),
        ...(filters.onSale ? { onSale: true } : {}),
      },
    }),
  { watch: [slug] },
);

watch(
  filters,
  () => {
    void refresh();
  },
  { deep: true },
);

function updateFilters(patch: Partial<ProductFilterParams>): void {
  Object.assign(filters, patch);
}

function resetFilters(): void {
  filters.sort = 'featured';
  filters.size = undefined;
  filters.color = undefined;
  filters.brand = undefined;
  filters.isNew = undefined;
  filters.onSale = undefined;
  filters.page = 1;
}

useSeoMeta({
  title: () => catData.value?.name ?? 'Kategori',
  description: () => catData.value?.description ?? 'ZARÉ kategori koleksiyonu.',
  ogTitle: () => `${catData.value?.name ?? 'Kategori'} | ZARÉ`,
  ogDescription: () => catData.value?.description ?? 'ZARÉ kategori koleksiyonu.',
  ogImage: () => catData.value?.image ?? '/images/editorial/woman-coat-01.jpg',
});
</script>

<template>
  <div class="z-container z-cat-page">
    <AppBreadcrumb :items="[{ label: catData?.name ?? slug }]" />

    <header class="z-cat-page__header">
      <div>
        <p class="z-eyebrow">KOLEKSİYON</p>
        <h1 class="z-heading-display z-cat-page__title">
          {{ catData?.name ?? slug }}
        </h1>
        <p v-if="catData?.description" class="z-cat-page__desc">
          {{ catData.description }}
        </p>
      </div>

      <div class="z-cat-page__actions">
        <span v-if="productsRes?.meta" class="z-cat-page__count">
          {{ productsRes.meta.total }} ÜRÜN
        </span>
        <AppButton
          variant="secondary"
          size="sm"
          class="z-cat-page__mobile-filter"
          @click="uiStore.openMobileFilter()"
        >
          <AppIcon name="sliders" :size="14" />
          FİLTRELE
        </AppButton>
      </div>
    </header>

    <div class="z-cat-page__layout">
      <FilterSidebar
        :filters="filters"
        :brands="brandsData ?? []"
        @update="updateFilters"
        @reset="resetFilters"
      />

      <div class="z-cat-page__content">
        <ProductGrid
          :products="productsRes?.data ?? []"
          :loading="pending"
          :error="error ? 'Kategori ürünleri yüklenemedi.' : null"
          :columns="3"
          @retry="() => refresh()"
          @reset-filters="resetFilters"
        />

        <AppPagination
          v-if="productsRes?.meta"
          :page="productsRes.meta.page"
          :total-pages="productsRes.meta.totalPages"
          @change="updateFilters({ page: $event })"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.z-cat-page {
  padding-bottom: 48px;
}

.z-cat-page__header {
  display: flex;
  flex-direction: column;
  gap: 16px;
  justify-content: space-between;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 28px;
}

@media (min-width: 768px) {
  .z-cat-page__header {
    flex-direction: row;
    align-items: flex-end;
  }
}

.z-cat-page__title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  margin-top: 4px;
}

.z-cat-page__desc {
  margin-top: 8px;
  font-size: var(--text-xs);
  color: var(--color-ink-secondary);
  max-width: 560px;
}

.z-cat-page__actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.z-cat-page__count {
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  color: var(--color-muted);
}

@media (min-width: 1024px) {
  .z-cat-page__mobile-filter {
    display: none;
  }
}

.z-cat-page__layout {
  display: flex;
  gap: 36px;
  align-items: flex-start;
}

.z-cat-page__content {
  flex: 1;
  min-width: 0;
}
</style>
