<script setup lang="ts">
import type { ApiResponse, Campaign } from '~/types';

const config = useRuntimeConfig();
const apiBase = String(config.public.apiBase);

useSeoMeta({
  title: 'Kampanyalar ve Özel Fiyatlar',
  description: 'ZARÉ sezon kampanyaları, editöryal kapsüller ve Special Prices seçkisi.',
});

const { data: campaigns, pending, error, refresh } = await useAsyncData('campaigns-list', () =>
  $fetch<ApiResponse<Campaign[]>>(`${apiBase}/campaigns`).then((r) => r.data),
);
</script>

<template>
  <div class="z-container z-campaigns">
    <AppBreadcrumb :items="[{ label: 'KAMPANYALAR' }]" />
    <header class="z-campaigns__head">
      <p class="z-eyebrow">SEZON FIRSATLARI</p>
      <h1 class="z-heading-display z-campaigns__title">KAMPANYALAR & SPECIAL PRICES</h1>
    </header>

    <div v-if="pending" class="z-campaigns__grid">
      <AppSkeleton v-for="n in 4" :key="n" aspect-ratio="16 / 9" />
    </div>
    <div v-else-if="error" class="z-campaigns__error">
      <p>Kampanyalar yüklenemedi.</p>
      <AppButton variant="secondary" @click="() => refresh()">TEKRAR DENE</AppButton>
    </div>
    <div v-else class="z-campaigns__grid">
      <NuxtLink
        v-for="camp in campaigns"
        :key="camp.slug"
        :to="`/campaigns/${camp.slug}`"
        class="z-camp-card"
      >
        <AppImage :src="camp.bannerImage" :alt="camp.title" aspect-ratio="16 / 9" />
        <div class="z-camp-card__body">
          <div class="z-camp-card__badges">
            <AppBadge variant="dark">{{ camp.badge }}</AppBadge>
            <AppBadge variant="danger">{{ camp.discountLabel }}</AppBadge>
          </div>
          <h2 class="z-camp-card__title">{{ camp.title }}</h2>
          <p class="z-camp-card__desc">{{ camp.subtitle }}</p>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.z-campaigns {
  padding-bottom: 56px;
}

.z-campaigns__head {
  padding-bottom: 24px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 32px;
}

.z-campaigns__title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  margin-top: 6px;
}

.z-campaigns__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
}

@media (min-width: 768px) {
  .z-campaigns__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.z-camp-card {
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
}

.z-camp-card__body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.z-camp-card__badges {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.z-camp-card__title {
  font-size: var(--text-md);
  font-weight: 500;
  letter-spacing: 0.12em;
}

.z-camp-card__desc {
  font-size: var(--text-xs);
  color: var(--color-ink-secondary);
}

.z-campaigns__error {
  padding-block: 48px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
</style>
