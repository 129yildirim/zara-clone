<script setup lang="ts">
import type { ApiResponse, Banner, Category, PaginatedResponse, Product } from '~/types';

const config = useRuntimeConfig();
const apiBase = String(config.public.apiBase);

useSeoMeta({
  title: 'Yeni Sezon Kadın, Erkek ve Çocuk Koleksiyonu',
  description: 'ZARÉ — Minimalist yüksek moda, yeni sezon kaban, blazer, elbise ve aksesuar koleksiyonları.',
  ogTitle: 'ZARÉ | Yeni Sezon Koleksiyonları',
  ogDescription: 'Mimari silüetler ve zamansız monokrom dokularla yeni sezon koleksiyonunu keşfedin.',
  ogImage: '/images/banners/banner-1.svg',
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
</script>

<template>
  <div class="z-home">
    <div v-if="pending" class="z-container z-home__loading">
      <AppSkeleton height="540px" />
    </div>

    <div v-else-if="error" class="z-container z-home__error">
      <AppIcon name="alert" :size="28" />
      <p>Ana sayfa verileri yüklenirken bir sorun oluştu. Yerel API sunucusunun çalıştığından emin olun.</p>
      <AppButton variant="secondary" @click="() => refresh()">
        <AppIcon name="refresh" :size="14" />
        TEKRAR DENE
      </AppButton>
    </div>

    <template v-else-if="data">
      <HeroCarousel :banners="data.heroBanners" />

      <section class="z-container z-home__section">
        <div class="z-home__section-head">
          <div>
            <p class="z-eyebrow">EDİTÖRYAL KATEGORİLER</p>
            <h2 class="z-heading-section">SEZON SEÇKİLERİ</h2>
          </div>
          <NuxtLink to="/category/woman-coats" class="z-home__more">
            TÜMÜNÜ GÖR
            <AppIcon name="arrow-right" :size="13" />
          </NuxtLink>
        </div>

        <div class="z-home__cat-grid">
          <NuxtLink
            v-for="cat in data.categories"
            :key="cat.slug"
            :to="`/category/${cat.slug}`"
            class="z-home__cat-card"
          >
            <AppImage :src="cat.image" :alt="cat.name" aspect-ratio="3 / 4" />
            <span class="z-home__cat-name">{{ cat.name }}</span>
          </NuxtLink>
        </div>
      </section>

      <EditorialBannerGrid :banners="data.editorialBanners" />

      <section class="z-container z-home__section">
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

      <section v-if="data.stripBanner" class="z-home__strip">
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

      <section class="z-container z-home__section">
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
  padding-block: 48px;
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

.z-home__cat-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

@media (min-width: 768px) {
  .z-home__cat-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1024px) {
  .z-home__cat-grid {
    grid-template-columns: repeat(6, 1fr);
  }
}

.z-home__cat-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.z-home__cat-name {
  font-size: var(--text-2xs);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.z-home__strip {
  background-color: #111111;
  color: #ffffff;
  padding-block: 56px;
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
</style>
