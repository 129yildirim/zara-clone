<script setup lang="ts">
import { computed } from 'vue';
import type { ApiResponse, Campaign, Product } from '~/types';

const route = useRoute();
const config = useRuntimeConfig();
const apiBase = String(config.public.apiBase);
const slug = computed(() => String(route.params.slug ?? ''));

const { data, pending, error, refresh } = await useAsyncData(
  () => `campaign-detail-${slug.value}`,
  () =>
    $fetch<ApiResponse<{ campaign: Campaign; products: Product[] }>>(`${apiBase}/campaigns/${slug.value}`).then(
      (r) => r.data,
    ),
  { watch: [slug] },
);

useSeoMeta({
  title: () => data.value?.campaign.title ?? 'Kampanya',
  description: () => data.value?.campaign.description ?? 'ZARÉ kampanya seçkisi.',
  ogImage: () => data.value?.campaign.bannerImage ?? '/images/banners/banner-6.svg',
});
</script>

<template>
  <div class="z-container z-camp-detail">
    <AppBreadcrumb
      :items="[
        { label: 'KAMPANYALAR', to: '/campaigns' },
        { label: data?.campaign.title ?? slug },
      ]"
    />

    <header v-if="data?.campaign" class="z-camp-detail__hero">
      <AppImage :src="data.campaign.bannerImage" :alt="data.campaign.title" aspect-ratio="21 / 9" />
      <div class="z-camp-detail__meta">
        <AppBadge variant="danger">{{ data.campaign.discountLabel }}</AppBadge>
        <h1 class="z-heading-display z-camp-detail__title">{{ data.campaign.title }}</h1>
        <p class="z-camp-detail__desc">{{ data.campaign.description }}</p>
      </div>
    </header>

    <ProductGrid
      :products="data?.products ?? []"
      :loading="pending"
      :error="error ? 'Kampanya ürünleri yüklenemedi.' : null"
      :columns="4"
      @retry="() => refresh()"
    />
  </div>
</template>

<style scoped>
.z-camp-detail {
  padding-bottom: 56px;
}

.z-camp-detail__hero {
  margin-bottom: 36px;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 28px;
}

.z-camp-detail__meta {
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.z-camp-detail__title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
}

.z-camp-detail__desc {
  font-size: var(--text-sm);
  color: var(--color-ink-secondary);
  max-width: 640px;
}
</style>
