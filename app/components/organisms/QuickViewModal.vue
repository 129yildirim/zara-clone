<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import type { Product, ProductSize } from '~/types';
import { useFavoritesStore } from '~/stores/favorites';
import { useUiStore } from '~/stores/ui';

const uiStore = useUiStore();
const favoritesStore = useFavoritesStore();
const { quickViewProductId } = storeToRefs(uiStore);
const { favoriteIds } = storeToRefs(favoritesStore);
const { fetchProductById } = useProducts();
const { addToCart } = useCart();
const { toggleFavorite } = useAuth();

const product = ref<Product | null>(null);
const loading = ref(false);
const selectedColor = ref('');
const selectedSize = ref<ProductSize | ''>('');

watch(quickViewProductId, async (id) => {
  if (!id) {
    product.value = null;
    return;
  }
  loading.value = true;
  try {
    const data = await fetchProductById(id);
    product.value = data;
    selectedColor.value = data.colors[0]?.name ?? '';
    selectedSize.value = data.sizes[0] ?? '';
  } catch {
    product.value = null;
  } finally {
    loading.value = false;
  }
});

const activeImage = computed(() => {
  if (!product.value) return '';
  const c = product.value.colors.find((col) => col.name === selectedColor.value);
  return c?.image ?? product.value.images[0] ?? '';
});

const unavailableSizes = computed<ProductSize[]>(() => {
  if (!product.value) return [];
  return product.value.variants
    .filter((v) => v.colorName === selectedColor.value && v.stock === 0)
    .map((v) => v.size);
});

function handleAdd(): void {
  if (!product.value || !selectedSize.value) return;
  addToCart(product.value, selectedColor.value, selectedSize.value, 1, true);
  uiStore.closeQuickView();
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="quickViewProductId"
        class="z-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Hızlı ürün önizleme"
        @click.self="uiStore.closeQuickView()"
      >
        <div class="z-quick-modal">
          <button
            type="button"
            class="z-quick-modal__close"
            aria-label="Önizlemeyi kapat"
            @click="uiStore.closeQuickView()"
          >
            <AppIcon name="close" :size="20" />
          </button>

          <div v-if="loading" class="z-quick-modal__loading">
            <AppSpinner size="lg" />
          </div>

          <div v-else-if="product" class="z-quick-modal__grid">
            <AppImage :src="activeImage" :alt="product.title" aspect-ratio="3 / 4" />

            <div class="z-quick-modal__info">
              <p class="z-eyebrow">{{ product.brandName }} · {{ product.referenceCode }}</p>
              <h2 class="z-quick-modal__title">{{ product.title }}</h2>
              <ProductPrice
                :price="product.price"
                :original-price="product.originalPrice"
                :discount-percentage="product.discountPercentage"
                size="lg"
              />
              <RatingStars :rating="product.rating" :review-count="product.reviewCount" />
              <p class="z-quick-modal__desc">{{ product.description }}</p>

              <div class="z-quick-modal__group">
                <span class="z-eyebrow">RENK</span>
                <ColorSwatch v-model="selectedColor" :colors="product.colors" />
              </div>

              <div class="z-quick-modal__group">
                <span class="z-eyebrow">BEDEN</span>
                <SizeSelector
                  v-model="selectedSize"
                  :sizes="product.sizes"
                  :unavailable-sizes="unavailableSizes"
                />
              </div>

              <div class="z-quick-modal__actions">
                <AppButton
                  variant="primary"
                  block
                  :disabled="!selectedSize"
                  @click="handleAdd"
                >
                  SEPETE EKLE
                </AppButton>
                <AppButton
                  variant="secondary"
                  @click="toggleFavorite(product.id)"
                >
                  <AppIcon
                    name="heart"
                    :size="16"
                    :filled="favoriteIds.includes(product.id)"
                  />
                </AppButton>
              </div>

              <NuxtLink
                :to="`/product/${product.id}`"
                class="z-quick-modal__more"
                @click="uiStore.closeQuickView()"
              >
                ÜRÜN DETAYLARINI GÖRÜNTÜLE
                <AppIcon name="arrow-right" :size="13" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.z-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  background-color: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.z-quick-modal {
  position: relative;
  width: 100%;
  max-width: 880px;
  max-height: 90vh;
  overflow-y: auto;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  padding: 28px;
}

.z-quick-modal__close {
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 6px;
  z-index: 2;
}

.z-quick-modal__loading {
  min-height: 360px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.z-quick-modal__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
}

@media (min-width: 768px) {
  .z-quick-modal__grid {
    grid-template-columns: 1fr 1.1fr;
  }
}

.z-quick-modal__info {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-quick-modal__title {
  font-size: var(--text-lg);
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.z-quick-modal__desc {
  font-size: var(--text-xs);
  color: var(--color-ink-secondary);
}

.z-quick-modal__group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.z-quick-modal__actions {
  display: flex;
  gap: 10px;
  margin-top: 6px;
}

.z-quick-modal__more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  text-decoration: underline;
  text-underline-offset: 4px;
  margin-top: 4px;
}
</style>
