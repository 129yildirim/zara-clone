<script setup lang="ts">
import { computed, reactive, watch } from 'vue';
import type { ApiResponse, Brand, PaginatedResponse, Product, ProductFilterParams } from '~/types';

const route = useRoute();
const config = useRuntimeConfig();
const apiBase = String(config.public.apiBase);
const slug = computed(() => String(route.params.slug ?? ''));

const filters = reactive<ProductFilterParams>({
  sort: 'featured',
  page: 1,
  limit: 12,
});

const { data: brand } = await useAsyncData(
  () => `brand-meta-${slug.value}`,
  () => $fetch<ApiResponse<Brand>>(`${apiBase}/brands/${slug.value}`).then((r) => r.data).catch(() => null),
  { watch: [slug] },
);

const { data: productsRes, pending, error, refresh } = await useAsyncData(
  () => `brand-products-${slug.value}-${filters.page}-${filters.sort}`,
  () =>
    $fetch<PaginatedResponse<Product>>(`${apiBase}/brands/${slug.value}/products`, {
      query: { sort: filters.sort, page: filters.page, limit: filters.limit },
    }),
  { watch: [slug] },
);

watch(filters, () => void refresh(), { deep: true });

useSeoMeta({
  title: () => brand.value?.name ?? 'Koleksiyon',
  description: () => brand.value?.description ?? 'ZARÉ kapsül koleksiyonu.',
  ogImage: () => brand.value?.coverImage ?? '/images/editorial/woman-coat-01.jpg',
});
</script>

<template>
  <div class="z-container z-brand-detail">
    <AppBreadcrumb
      :items="[
        { label: 'KOLEKSİYONLAR', to: '/brands' },
        { label: brand?.name ?? slug },
      ]"
    />

    <header v-if="brand" class="z-brand-detail__hero">
      <div class="z-brand-detail__copy">
        <p class="z-eyebrow">{{ brand.editorialNote }}</p>
        <h1 class="z-heading-display z-brand-detail__title">{{ brand.name }}</h1>
        <p class="z-brand-detail__desc">{{ brand.description }}</p>
      </div>
      <AppImage :src="brand.coverImage" :alt="brand.name" aspect-ratio="16 / 9" />
    </header>

    <ProductGrid
      :products="productsRes?.data ?? []"
      :loading="pending"
      :error="error ? 'Koleksiyon ürünleri yüklenemedi.' : null"
      :columns="4"
      @retry="() => refresh()"
    />

    <AppPagination
      v-if="productsRes?.meta"
      :page="productsRes.meta.page"
      :total-pages="productsRes.meta.totalPages"
      @change="filters.page = $event"
    />
  </div>
</template>

<style scoped>
.z-brand-detail {
  padding-bottom: 56px;
}

.z-brand-detail__hero {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  align-items: center;
  padding-bottom: 32px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 32px;
}

@media (min-width: 900px) {
  .z-brand-detail__hero {
    grid-template-columns: 1fr 1.2fr;
  }
}

.z-brand-detail__title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  margin-block: 8px;
}

.z-brand-detail__desc {
  font-size: var(--text-sm);
  color: var(--color-ink-secondary);
}
</style>
