<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import type { Banner } from '~/types';

interface Props {
  banners: Banner[];
  landing?: boolean;
}

const props = withDefaults(defineProps<Props>(), { landing: false });

const activeIndex = ref(0);
const scrollOffset = ref(0);
let timer: ReturnType<typeof setInterval> | null = null;

function updateHeroScroll(): void {
  if (props.landing) scrollOffset.value = Math.min(window.scrollY * 0.12, 90);
}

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
  if (props.landing) {
    updateHeroScroll();
    window.addEventListener('scroll', updateHeroScroll, { passive: true });
  }
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
  if (props.landing) window.removeEventListener('scroll', updateHeroScroll);
});
</script>

<template>
  <section
    v-if="props.banners.length > 0"
    class="z-hero"
    :class="{ 'z-hero--landing': props.landing }"
    aria-label="Öne çıkan koleksiyonlar"
  >
    <div class="z-hero__slides">
      <div
        v-for="(banner, idx) in props.banners"
        v-show="idx === activeIndex"
        :key="banner.id"
        class="z-hero__slide"
        :class="`z-hero__slide--${banner.theme}`"
      >
        <img
          :src="banner.image"
          :alt="props.landing ? 'Model siyah palto ve çanta ile editöryal poz veriyor' : banner.title"
          class="z-hero__img"
          :style="props.landing ? { transform: `translate3d(0, ${scrollOffset}px, 0) scale(1.06)` } : undefined"
        >
        <h1
          v-if="props.landing"
          class="z-hero__wordmark"
          aria-label="ZARÉ"
          :style="{ marginTop: `${scrollOffset * -0.2}px` }"
        >ZARÉ</h1>
        <div v-else class="z-hero__overlay z-container">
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

    <a
      v-if="props.landing"
      href="#home-discovery"
      class="z-hero__landing-arrow"
      aria-label="Yeni gelenlere kaydır"
    >
      <span>AŞAĞI KAYDIRIN</span>
      <AppIcon name="arrow-right" :size="22" />
    </a>

    <div v-else-if="props.banners.length > 1" class="z-hero__controls z-container">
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

.z-hero--landing {
  height: 100svh;
  min-height: 600px;
  max-height: 1100px;
  background: #c8c0b5;
}

.z-hero--landing .z-hero__img {
  position: absolute;
  inset: 0 auto 0 0;
  width: 76%;
  object-position: center 28%;
  will-change: transform;
}

.z-hero--landing::after {
  position: absolute;
  inset: 0;
  content: '';
  pointer-events: none;
  background: linear-gradient(90deg, transparent 42%, rgba(200, 192, 181, 0.42) 63%, #c8c0b5 83%);
}

.z-hero__wordmark {
  position: absolute;
  z-index: 2;
  top: 56%;
  left: 67%;
  transform: translateY(-50%) scaleX(.78);
  transform-origin: left center;
  color: #050505;
  font-family: var(--font-serif);
  font-size: clamp(5rem, 19vw, 18rem);
  font-weight: 500;
  letter-spacing: -0.11em;
  line-height: 0.76;
  white-space: nowrap;
}

.z-hero__landing-arrow {
  position: absolute;
  z-index: 3;
  right: clamp(42px, 4.8vw, 68px);
  bottom: 7.5%;
  display: flex;
  align-items: center;
}

.z-hero__landing-arrow span { display: none; }

.z-hero__landing-arrow :deep(svg) {
  transform: rotate(90deg);
  width: 22px;
  height: 22px;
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

@media (max-width: 720px) {
  .z-hero--landing {
    min-height: 620px;
    height: 100svh;
  }

  .z-hero--landing .z-hero__img {
    width: 100%;
    object-position: 43% center;
  }

  .z-hero--landing::after {
    background: linear-gradient(90deg, rgba(200, 192, 181, 0.02) 20%, rgba(200, 192, 181, 0.4) 72%, #c8c0b5 100%);
  }

  .z-hero__wordmark {
    top: 54%;
    left: 40%;
    font-size: clamp(5rem, 22vw, 10rem);
    transform: translateY(-50%) scaleX(.78);
  }

  .z-hero__landing-arrow {
    right: 22px;
    bottom: 6%;
  }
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
