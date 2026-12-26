<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import type { ApiResponse, Banner, Category, PaginatedResponse, Product } from '~/types';

definePageMeta({ layout: 'home' });

const config = useRuntimeConfig();
const apiBase = String(config.public.apiBase);
const homeRoot = ref<HTMLElement | null>(null);
const revealReady = ref(false);
let revealObserver: IntersectionObserver | null = null;

useSeoMeta({
  title: 'Yeni Sezon Kadın, Erkek ve Çocuk Koleksiyonu',
  description: 'ZARÉ — Minimalist yüksek moda, yeni sezon kaban, blazer, elbise ve aksesuar koleksiyonları.',
  ogTitle: 'ZARÉ | Yeni Sezon Koleksiyonları',
  ogDescription: 'Mimari silüetler ve zamansız monokrom dokularla yeni sezon koleksiyonunu keşfedin.',
  ogImage: '/images/editorial/woman-coat-01.jpg',
});

const { data, pending, error, refresh } = await useAsyncData('home-editorial', async () => {
  const [bannersRes, categoriesRes, featuredRes, newArrivalsRes] = await Promise.all([
    $fetch<ApiResponse<Banner[]>>(`${apiBase}/banners`),
    $fetch<ApiResponse<Category[]>>(`${apiBase}/categories`),
    $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: { sort: 'featured', limit: 8 },
    }),
    $fetch<PaginatedResponse<Product>>(`${apiBase}/products`, {
      query: { isNew: true, limit: 4 },
    }),
  ]);

  return {
    heroBanners: bannersRes.data.filter((b) => b.placement === 'hero'),
    editorialBanners: bannersRes.data.filter((b) => b.placement === 'editorial'),
    stripBanner: bannersRes.data.find((b) => b.placement === 'strip') ?? null,
    categories: categoriesRes.data.slice(0, 6),
    featuredProducts: featuredRes.data,
    newProducts: newArrivalsRes.data,
  };
});

onMounted(() => {
  if (!homeRoot.value || !('IntersectionObserver' in window)) return;
  revealReady.value = true;
  revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      revealObserver?.unobserve(entry.target);
    }
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });

  homeRoot.value.querySelectorAll('[data-reveal]').forEach((element) => {
    revealObserver?.observe(element);
  });
});

onBeforeUnmount(() => revealObserver?.disconnect());
</script>

<template>
  <div ref="homeRoot" class="z-home" :class="{ 'z-home--reveal-ready': revealReady }">
    <div v-if="pending" class="z-container z-home__loading">
      <AppSkeleton height="540px" />
    </div>

    <div v-else-if="error" class="z-container z-home__error">
      <AppIcon name="alert" :size="28" />
      <p>Katalog verileri yüklenemedi. API sunucusunun çalıştığını ve Firebase katalog erişimini kontrol edin.</p>
      <AppButton variant="secondary" @click="() => refresh()">
        <AppIcon name="refresh" :size="14" />
        TEKRAR DENE
      </AppButton>
    </div>

    <template v-else-if="data">
      <HeroCarousel :banners="data.heroBanners.slice(0, 1)" landing />

      <section class="z-home__story" data-reveal>
        <div class="z-home__story-image">
          <img :src="data.categories[0]?.image" alt="Yeni sezon dış giyim koleksiyonu" loading="lazy">
        </div>
        <div class="z-home__story-copy">
          <span class="z-home__story-index">01 / YENİ SEZON</span>
          <p class="z-eyebrow">ZARÉ STUDIO · 2026</p>
          <h2 class="z-home__story-title">FORMUN<br>YENİ HALİ</h2>
          <p class="z-home__story-description">Keskin çizgiler, dokulu yüzeyler ve günün ritmine uyum sağlayan parçalar.</p>
          <NuxtLink to="/category/woman-coats" class="z-home__story-link">
            KOLEKSİYONU KEŞFET <AppIcon name="arrow-right" :size="15" />
          </NuxtLink>
        </div>
      </section>

      <section class="z-home__editorial" aria-label="Editöryal koleksiyonlar">
        <div class="z-home__editorial-intro" data-reveal>
          <span class="z-home__story-index">02 / SEÇKİLER</span>
          <h2>FARKLI<br>YAKLAŞIMLAR</h2>
          <NuxtLink to="/brands">TÜM HİKÂYELER <AppIcon name="arrow-right" :size="14" /></NuxtLink>
        </div>
        <EditorialBannerGrid :banners="data.editorialBanners" />
      </section>

      <section class="z-container z-home__section z-home__products" data-reveal>
        <div class="z-home__section-head">
          <div>
            <p class="z-eyebrow">ÖNE ÇIKANLAR</p>
            <h2 class="z-heading-section">ATELIER SEÇKİSİ</h2>
          </div>
          <NuxtLink to="/search?sort=featured" class="z-home__more">
            KOLEKSİYONU İNCELE
            <AppIcon name="arrow-right" :size="13" />
          </NuxtLink>
        </div>
        <ProductGrid :products="data.featuredProducts" :columns="4" />
      </section>

      <section v-if="data.stripBanner" class="z-home__strip" data-reveal>
        <div class="z-container z-home__strip-inner">
          <div>
            <p class="z-eyebrow">{{ data.stripBanner.eyebrow }}</p>
            <h2 class="z-heading-display z-home__strip-title">{{ data.stripBanner.title }}</h2>
            <p class="z-home__strip-sub">{{ data.stripBanner.subtitle }}</p>
          </div>
          <AppButton :to="data.stripBanner.ctaLink" variant="secondary">
            {{ data.stripBanner.ctaLabel }}
          </AppButton>
        </div>
      </section>

      <section id="home-discovery" class="z-container z-home__section z-home__products" data-reveal>
        <div class="z-home__section-head">
          <div>
            <p class="z-eyebrow">YENİ GELENLER</p>
            <h2 class="z-heading-section">BU HAFTA STÜDYODA</h2>
          </div>
          <NuxtLink to="/search?isNew=true" class="z-home__more">
            YENİLERİ GÖR
            <AppIcon name="arrow-right" :size="13" />
          </NuxtLink>
        </div>
        <ProductGrid :products="data.newProducts" :columns="4" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.z-home__loading,
.z-home__error {
  padding-block: 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  text-align: center;
}

.z-home__section {
  padding-block: clamp(56px, 9vw, 140px);
}

.z-home__section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 24px;
}

.z-home__more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.z-home--reveal-ready [data-reveal] {
  opacity: 0;
  transform: translate3d(0, 38px, 0);
  transition: opacity 900ms cubic-bezier(.2,.7,.2,1), transform 1100ms cubic-bezier(.2,.7,.2,1);
}

.z-home--reveal-ready [data-reveal].is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.z-home__story {
  min-height: min(92svh, 980px);
  display: grid;
  grid-template-columns: 1fr;
  background: #e9e5df;
  overflow: hidden;
}

.z-home__story-image {
  min-height: 62svh;
  overflow: hidden;
}

.z-home__story-image img {
  width: 100%;
  height: 100%;
  min-height: 62svh;
  object-fit: cover;
  object-position: center 32%;
  transition: transform 1.2s cubic-bezier(.2,.7,.2,1);
}

.z-home__story:hover .z-home__story-image img {
  transform: scale(1.035);
}

.z-home__story-copy {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 54px clamp(26px, 7vw, 120px);
}

.z-home__story-index {
  display: block;
  font-size: 9px;
  letter-spacing: .18em;
  margin-bottom: 32px;
}

.z-home__story-title {
  font-family: var(--font-serif);
  font-size: clamp(3.5rem, 8.4vw, 8.8rem);
  font-weight: 400;
  letter-spacing: -.065em;
  line-height: .84;
}

.z-home__story-description {
  max-width: 270px;
  margin-top: 28px;
  font-size: var(--text-sm);
  line-height: 1.7;
}

.z-home__story-link,
.z-home__editorial-intro a {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  margin-top: 42px;
  padding-bottom: 8px;
  border-bottom: 1px solid currentColor;
  font-size: 9px;
  letter-spacing: .17em;
}

.z-home__editorial {
  padding-block: clamp(82px, 12vw, 180px) 30px;
}

.z-home__editorial-intro {
  min-height: 45svh;
  padding: 0 clamp(20px, 9vw, 150px) 70px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.z-home__editorial-intro h2 {
  font-family: var(--font-serif);
  font-size: clamp(3rem, 7.5vw, 7rem);
  font-weight: 400;
  letter-spacing: -.055em;
  line-height: .86;
}

.z-home__editorial-intro a {
  align-self: flex-start;
}

.z-home__strip {
  background-color: #111111;
  color: #ffffff;
  min-height: 72svh;
  padding-block: 100px;
  display: flex;
  align-items: center;
}

.z-home__strip-inner {
  display: flex;
  flex-direction: column;
  gap: 20px;
  justify-content: space-between;
  align-items: flex-start;
}

@media (min-width: 768px) {
  .z-home__strip-inner {
    flex-direction: row;
    align-items: center;
  }
}

.z-home__strip-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  margin-block: 6px;
}

.z-home__strip-sub {
  font-size: var(--text-xs);
  color: #cccccc;
  max-width: 520px;
}

.z-home__products .z-home__section-head {
  margin-bottom: 40px;
}

#home-discovery {
  scroll-margin-top: 12px;
}

@media (min-width: 900px) {
  .z-home__story {
    grid-template-columns: 1.04fr .96fr;
  }

  .z-home__story-image,
  .z-home__story-image img {
    min-height: 92svh;
  }

  .z-home__story-copy {
    padding-inline: clamp(40px, 8vw, 130px);
  }
}

@media (max-width: 600px) {
  .z-home__story-image,
  .z-home__story-image img {
    min-height: 68svh;
  }

  .z-home__story-copy {
    min-height: 58svh;
  }

  .z-home__editorial-intro {
    min-height: 42svh;
  }

  .z-home__section-head {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .z-home--reveal-ready [data-reveal],
  .z-home--reveal-ready [data-reveal].is-visible {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
