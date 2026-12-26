<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import type { ApiResponse, Product, ProductSize } from '~/types';
import { useFavoritesStore } from '~/stores/favorites';

const route = useRoute();
const config = useRuntimeConfig();
const apiBase = String(config.public.apiBase);

const productId = computed(() => String(route.params.id ?? ''));
const favoritesStore = useFavoritesStore();
const { favoriteIds } = storeToRefs(favoritesStore);
const { addToCart } = useCart();
const { toggleFavorite } = useAuth();

const { data: product, pending, error, refresh } = await useAsyncData(
  () => `product-detail-${productId.value}`,
  () => $fetch<ApiResponse<Product>>(`${apiBase}/products/${productId.value}`).then((r) => r.data),
  { watch: [productId] },
);

const { data: relatedProducts } = await useAsyncData(
  () => `product-related-${productId.value}`,
  () => $fetch<ApiResponse<Product[]>>(`${apiBase}/products/${productId.value}/related`).then((r) => r.data).catch(() => [] as Product[]),
  { watch: [productId] },
);

const selectedColor = ref('');
const selectedSize = ref<ProductSize | ''>('');
const quantity = ref(1);
const activeImageIndex = ref(0);

watch(
  product,
  (p) => {
    if (p) {
      selectedColor.value = p.colors[0]?.name ?? '';
      selectedSize.value = p.sizes[0] ?? '';
      activeImageIndex.value = 0;
    }
  },
  { immediate: true },
);

const activeImage = computed(() => {
  if (!product.value) return '';
  const colorMatch = product.value.colors.find((c) => c.name === selectedColor.value);
  return colorMatch?.image ?? product.value.images[activeImageIndex.value] ?? product.value.images[0] ?? '';
});

const unavailableSizes = computed<ProductSize[]>(() => {
  if (!product.value) return [];
  return product.value.variants
    .filter((v) => v.colorName === selectedColor.value && v.stock === 0)
    .map((v) => v.size);
});

function handleAddToCart(): void {
  if (!product.value || !selectedSize.value) return;
  addToCart(product.value, selectedColor.value, selectedSize.value, quantity.value, true);
}

useSeoMeta({
  title: () => product.value?.title ?? 'Ürün Detayı',
  description: () => product.value?.description ?? 'ZARÉ ürün detayı.',
  ogTitle: () => `${product.value?.title ?? 'Ürün'} | ZARÉ`,
  ogDescription: () => product.value?.description ?? 'ZARÉ ürün detayı.',
  ogImage: () => product.value?.images[0] ?? '/images/editorial/woman-coat-01.jpg',
});
</script>

<template>
  <div class="z-container z-pdp">
    <div v-if="pending" class="z-pdp__loading">
      <AppSkeleton aspect-ratio="3 / 4" />
      <div class="z-pdp__loading-col">
        <AppSkeleton height="28px" width="60%" />
        <AppSkeleton height="22px" width="35%" />
        <AppSkeleton height="120px" />
      </div>
    </div>

    <div v-else-if="error || !product" class="z-pdp__error">
      <AppIcon name="alert" :size="28" />
      <p>Ürün bilgileri yüklenemedi.</p>
      <AppButton variant="secondary" @click="() => refresh()">TEKRAR DENE</AppButton>
    </div>

    <template v-else>
      <AppBreadcrumb
        :items="[
          { label: product.categoryName, to: `/category/${product.categorySlug}` },
          { label: product.title },
        ]"
      />

      <div class="z-pdp__grid">
        <div class="z-pdp__gallery">
          <AppImage :src="activeImage" :alt="product.title" aspect-ratio="3 / 4" loading="eager" />
          <div class="z-pdp__thumbs">
            <button
              v-for="(img, idx) in product.images"
              :key="`${img}-${idx}`"
              type="button"
              class="z-pdp__thumb"
              :class="{ active: activeImage === img }"
              @click="selectedColor = product.colors[idx]?.name ?? selectedColor; activeImageIndex = idx"
            >
              <AppImage :src="img" :alt="`${product.title} görünüm ${idx + 1}`" aspect-ratio="3 / 4" />
            </button>
          </div>
        </div>

        <div class="z-pdp__info">
          <p class="z-eyebrow">{{ product.brandName }} · {{ product.referenceCode }}</p>
          <h1 class="z-pdp__title">{{ product.title }}</h1>

          <ProductPrice
            :price="product.price"
            :original-price="product.originalPrice"
            :discount-percentage="product.discountPercentage"
            size="lg"
          />

          <RatingStars :rating="product.rating" :review-count="product.reviewCount" />

          <p class="z-pdp__desc">{{ product.description }}</p>

          <AppDivider spacing="sm" />

          <div class="z-pdp__block">
            <span class="z-eyebrow">RENK</span>
            <ColorSwatch v-model="selectedColor" :colors="product.colors" />
          </div>

          <div class="z-pdp__block">
            <span class="z-eyebrow">BEDEN SEÇİMİ</span>
            <SizeSelector
              v-model="selectedSize"
              :sizes="product.sizes"
              :unavailable-sizes="unavailableSizes"
            />
          </div>

          <div class="z-pdp__block">
            <span class="z-eyebrow">ADET</span>
            <QuantitySelector v-model="quantity" :max="10" />
          </div>

          <div class="z-pdp__cta">
            <AppButton variant="primary" size="lg" block :disabled="!selectedSize" @click="handleAddToCart">
              SEPETE EKLE
            </AppButton>
            <AppButton
              variant="secondary"
              size="lg"
              aria-label="Favorilere ekle"
              @click="toggleFavorite(product.id)"
            >
              <AppIcon name="heart" :size="18" :filled="favoriteIds.includes(product.id)" />
            </AppButton>
          </div>

          <AppDivider spacing="sm" />

          <div class="z-pdp__details">
            <div>
              <h2 class="z-pdp__subhead">KUMAŞ VE İÇERİK</h2>
              <p class="z-pdp__detail-text">{{ product.composition }}</p>
            </div>
            <div>
              <h2 class="z-pdp__subhead">BAKIM TALİMATLARI</h2>
              <ul class="z-pdp__care">
                <li v-for="care in product.careInstructions" :key="care">• {{ care }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <ReviewSection
        :product-id="product.id"
        :product-title="product.title"
        :average-rating="product.rating"
      />

      <section v-if="relatedProducts && relatedProducts.length > 0" class="z-pdp__related">
        <h2 class="z-heading-section z-pdp__related-title">BENZER PARÇALAR</h2>
        <ProductGrid :products="relatedProducts.slice(0, 4)" :columns="4" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.z-pdp {
  padding-bottom: 56px;
}

.z-pdp__loading {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  padding-block: 40px;
}

@media (min-width: 768px) {
  .z-pdp__loading {
    grid-template-columns: 1fr 1fr;
  }
}

.z-pdp__loading-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.z-pdp__error {
  padding-block: 64px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.z-pdp__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin-bottom: 56px;
}

@media (min-width: 900px) {
  .z-pdp__grid {
    grid-template-columns: 1.1fr 0.9fr;
    gap: 52px;
  }
}

.z-pdp__gallery {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.z-pdp__thumbs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.z-pdp__thumb {
  border: 1px solid transparent;
}

.z-pdp__thumb.active {
  border-color: var(--color-ink);
}

.z-pdp__info {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-pdp__title {
  font-size: var(--text-xl);
  font-weight: 400;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.z-pdp__desc {
  font-size: var(--text-sm);
  color: var(--color-ink-secondary);
  line-height: 1.6;
}

.z-pdp__block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.z-pdp__cta {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

.z-pdp__details {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-pdp__subhead {
  font-size: var(--text-xs);
  letter-spacing: 0.12em;
  margin-bottom: 4px;
}

.z-pdp__detail-text,
.z-pdp__care {
  font-size: var(--text-xs);
  color: var(--color-ink-secondary);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.z-pdp__related {
  padding-top: 48px;
}

.z-pdp__related-title {
  margin-bottom: 24px;
}
</style>
