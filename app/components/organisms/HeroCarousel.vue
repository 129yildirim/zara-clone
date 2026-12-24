<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import type { Banner } from '~/types';

interface Props {
  banners: Banner[];
}

const props = defineProps<Props>();

const activeIndex = ref(0);
let timer: ReturnType<typeof setInterval> | null = null;

function next(): void {
  if (props.banners.length <= 1) return;
  activeIndex.value = (activeIndex.value + 1) % props.banners.length;
}

function prev(): void {
  if (props.banners.length <= 1) return;
  activeIndex.value = (activeIndex.value - 1 + props.banners.length) % props.banners.length;
}

onMounted(() => {
  if (props.banners.length > 1) {
    timer = setInterval(next, 6000);
  }
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <section v-if="props.banners.length > 0" class="z-hero" aria-label="Öne çıkan koleksiyonlar">
    <div class="z-hero__slides">
      <div
        v-for="(banner, idx) in props.banners"
        v-show="idx === activeIndex"
        :key="banner.id"
        class="z-hero__slide"
        :class="`z-hero__slide--${banner.theme}`"
      >
        <img :src="banner.image" :alt="banner.title" class="z-hero__img">
        <div class="z-hero__overlay z-container">
          <div class="z-hero__copy">
            <p class="z-hero__eyebrow">{{ banner.eyebrow }}</p>
            <h1 class="z-hero__title z-heading-display">{{ banner.title }}</h1>
            <p class="z-hero__subtitle">{{ banner.subtitle }}</p>
            <div class="z-hero__cta">
              <AppButton :to="banner.ctaLink" :variant="banner.theme === 'dark' ? 'secondary' : 'primary'">
                {{ banner.ctaLabel }}
                <AppIcon name="arrow-right" :size="14" />
              </AppButton>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="props.banners.length > 1" class="z-hero__controls z-container">
      <div class="z-hero__dots">
        <button
          v-for="(banner, idx) in props.banners"
          :key="banner.id"
          type="button"
          class="z-hero__dot"
          :class="{ active: idx === activeIndex }"
          :aria-label="`Slayt ${idx + 1}`"
          @click="activeIndex = idx"
        />
      </div>
      <div class="z-hero__arrows">
        <button type="button" class="z-hero__arrow" aria-label="Önceki slayt" @click="prev">
          <AppIcon name="chevron-left" :size="18" />
        </button>
        <button type="button" class="z-hero__arrow" aria-label="Sonraki slayt" @click="next">
          <AppIcon name="chevron-right" :size="18" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.z-hero {
  position: relative;
  width: 100%;
  min-height: 480px;
  height: min(78vh, 680px);
  overflow: hidden;
  background-color: #111111;
}

.z-hero__slides,
.z-hero__slide {
  width: 100%;
  height: 100%;
  position: relative;
}

.z-hero__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.z-hero__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  padding-bottom: 64px;
}

.z-hero__copy {
  max-width: 540px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.z-hero__slide--dark .z-hero__copy {
  color: #ffffff;
}

.z-hero__slide--light .z-hero__copy {
  color: #111111;
}

.z-hero__eyebrow {
  font-size: var(--text-2xs);
  letter-spacing: 0.2em;
  opacity: 0.8;
}

.z-hero__title {
  font-size: clamp(2rem, 4vw, 3.5rem);
}

.z-hero__subtitle {
  font-size: var(--text-sm);
  line-height: 1.5;
  opacity: 0.9;
}

.z-hero__cta {
  margin-top: 6px;
}

.z-hero__controls {
  position: absolute;
  bottom: 20px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.z-hero__dots {
  display: flex;
  gap: 8px;
}

.z-hero__dot {
  width: 28px;
  height: 2px;
  background-color: rgba(150, 150, 150, 0.5);
  transition: background-color var(--transition-fast);
}

.z-hero__dot.active {
  background-color: #ffffff;
}

.z-hero__arrows {
  display: flex;
  gap: 8px;
}

.z-hero__arrow {
  width: 36px;
  height: 36px;
  background-color: rgba(255, 255, 255, 0.88);
  color: #000000;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
