<script setup lang="ts">
import type { ApiResponse, Brand } from '~/types';

const config = useRuntimeConfig();
const apiBase = String(config.public.apiBase);

useSeoMeta({
  title: 'Markalar ve Kapsül Koleksiyonlar',
  description: 'ZARÉ Studio, Atelier Noir, SRPLS Edit ve Linen Archive kapsül koleksiyonlarını keşfedin.',
});

const { data: brands, pending, error, refresh } = await useAsyncData('brands-index', () =>
  $fetch<ApiResponse<Brand[]>>(`${apiBase}/brands`).then((r) => r.data),
);
</script>

<template>
  <div class="z-container z-brands-page">
    <AppBreadcrumb :items="[{ label: 'KOLEKSİYONLAR' }]" />
    <header class="z-brands-page__head">
      <p class="z-eyebrow">EDİTÖRYAL SERİLER</p>
      <h1 class="z-heading-display z-brands-page__title">MARKALAR & KAPSÜLLER</h1>
    </header>

    <div v-if="pending" class="z-brands-page__grid">
      <AppSkeleton v-for="n in 4" :key="n" aspect-ratio="16 / 10" />
    </div>
    <div v-else-if="error" class="z-brands-page__error">
      <p>Koleksiyonlar yüklenemedi.</p>
      <AppButton variant="secondary" @click="() => refresh()">TEKRAR DENE</AppButton>
    </div>
    <div v-else class="z-brands-page__grid">
      <NuxtLink
        v-for="brand in brands"
        :key="brand.slug"
        :to="`/brands/${brand.slug}`"
        class="z-brand-card"
      >
        <AppImage :src="brand.coverImage" :alt="brand.name" aspect-ratio="16 / 10" />
        <div class="z-brand-card__body">
          <p class="z-eyebrow">{{ brand.editorialNote }}</p>
          <h2 class="z-brand-card__title">{{ brand.name }}</h2>
          <p class="z-brand-card__desc">{{ brand.tagline }}</p>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.z-brands-page {
  padding-bottom: 56px;
}

.z-brands-page__head {
  padding-bottom: 24px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 32px;
}

.z-brands-page__title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  margin-top: 6px;
}

.z-brands-page__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
}

@media (min-width: 768px) {
  .z-brands-page__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.z-brand-card {
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
}

.z-brand-card__body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.z-brand-card__title {
  font-size: var(--text-md);
  font-weight: 500;
  letter-spacing: 0.14em;
}

.z-brand-card__desc {
  font-size: var(--text-xs);
  color: var(--color-ink-secondary);
}

.z-brands-page__error {
  padding-block: 48px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
</style>
