<script setup lang="ts">
import { storeToRefs } from 'pinia';
import type { Product, ProductSize } from '~/types';
import { useFavoritesStore } from '~/stores/favorites';
import { useUiStore } from '~/stores/ui';

interface Props {
  products: Product[];
  loading?: boolean;
  error?: string | null;
  columns?: 3 | 4;
  emptyTitle?: string;
  emptyDescription?: string;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  error: null,
  columns: 4,
  emptyTitle: 'ÜRÜN BULUNAMADI',
  emptyDescription: 'Seçtiğiniz filtrelere uygun parça bulunamadı. Filtreleri sıfırlamayı deneyebilirsiniz.',
});

const emit = defineEmits<{
  retry: [];
  resetFilters: [];
}>();

const favoritesStore = useFavoritesStore();
const uiStore = useUiStore();
const { addToCart } = useCart();
const { toggleFavorite } = useAuth();
const { favoriteIds } = storeToRefs(favoritesStore);

function handleQuickAdd(product: Product, colorName: string, size: ProductSize): void {
  addToCart(product, colorName, size, 1, true);
}
</script>

<template>
  <div v-if="props.loading" class="z-grid" :class="`z-grid--${props.columns}`">
    <div v-for="n in 8" :key="n" class="z-grid__skeleton">
      <AppSkeleton aspect-ratio="3 / 4" />
      <AppSkeleton height="14px" width="75%" />
      <AppSkeleton height="14px" width="40%" />
    </div>
  </div>

  <div v-else-if="props.error" class="z-grid__error">
    <AppIcon name="alert" :size="28" />
    <p>{{ props.error }}</p>
    <AppButton variant="secondary" size="sm" @click="emit('retry')">
      <AppIcon name="refresh" :size="14" />
      TEKRAR DENE
    </AppButton>
  </div>

  <EmptyState
    v-else-if="props.products.length === 0"
    :title="props.emptyTitle"
    :description="props.emptyDescription"
    icon="search"
    action-label="FİLTRELERİ SIFIRLA"
    @action="emit('resetFilters')"
  />

  <div v-else class="z-grid" :class="`z-grid--${props.columns}`">
    <ProductCard
      v-for="product in props.products"
      :key="product.id"
      :product="product"
      :is-favorite="favoriteIds.includes(product.id)"
      @toggle-favorite="toggleFavorite"
      @quick-view="uiStore.openQuickView"
      @quick-add="handleQuickAdd"
    />
  </div>
</template>

<style scoped>
.z-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px 14px;
}

@media (min-width: 768px) {
  .z-grid--3,
  .z-grid--4 {
    grid-template-columns: repeat(3, 1fr);
    gap: 32px 20px;
  }
}

@media (min-width: 1024px) {
  .z-grid--4 {
    grid-template-columns: repeat(4, 1fr);
    gap: 36px 22px;
  }
}

.z-grid__skeleton {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.z-grid__error {
  border: 1px solid var(--color-border);
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
  font-size: var(--text-sm);
}
</style>
