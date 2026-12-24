<script setup lang="ts">
import type { Banner } from '~/types';

interface Props {
  banners: Banner[];
}

const props = defineProps<Props>();
</script>

<template>
  <section class="z-editorial-grid z-container" aria-label="Editöryal hikayeler">
    <article
      v-for="banner in props.banners"
      :key="banner.id"
      class="z-editorial-card"
      :class="`z-editorial-card--${banner.theme}`"
    >
      <NuxtLink :to="banner.ctaLink" class="z-editorial-card__link">
        <img :src="banner.image" :alt="banner.title" class="z-editorial-card__img" loading="lazy">
        <div class="z-editorial-card__caption">
          <p class="z-editorial-card__eyebrow">{{ banner.eyebrow }}</p>
          <h2 class="z-editorial-card__title z-heading-display">{{ banner.title }}</h2>
          <p class="z-editorial-card__subtitle">{{ banner.subtitle }}</p>
          <span class="z-editorial-card__cta">
            {{ banner.ctaLabel }}
            <AppIcon name="arrow-right" :size="13" />
          </span>
        </div>
      </NuxtLink>
    </article>
  </section>
</template>

<style scoped>
.z-editorial-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  padding-block: 48px;
}

@media (min-width: 768px) {
  .z-editorial-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.z-editorial-card {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid var(--color-border);
}

.z-editorial-card__link {
  display: block;
  width: 100%;
  height: 100%;
}

.z-editorial-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.z-editorial-card:hover .z-editorial-card__img {
  transform: scale(1.03);
}

.z-editorial-card__caption {
  position: absolute;
  inset: 0;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 6px;
}

.z-editorial-card--dark .z-editorial-card__caption {
  color: #ffffff;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.55), transparent 60%);
}

.z-editorial-card--light .z-editorial-card__caption {
  color: #111111;
  background: linear-gradient(to top, rgba(255, 255, 255, 0.7), transparent 60%);
}

.z-editorial-card__eyebrow {
  font-size: var(--text-2xs);
  letter-spacing: 0.16em;
}

.z-editorial-card__title {
  font-size: 1.5rem;
}

.z-editorial-card__subtitle {
  font-size: var(--text-xs);
  max-width: 380px;
  opacity: 0.9;
}

.z-editorial-card__cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-top: 6px;
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
