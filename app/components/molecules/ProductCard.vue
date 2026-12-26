<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Product, ProductSize } from '~/types';

interface Props {
  product: Product;
  isFavorite?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isFavorite: false,
});

const emit = defineEmits<{
  toggleFavorite: [productId: string];
  quickView: [productId: string];
  quickAdd: [product: Product, colorName: string, size: ProductSize];
}>();

const selectedColorName = ref(props.product.colors[0]?.name ?? '');

const activeImage = computed(() => {
  const matched = props.product.colors.find((c) => c.name === selectedColorName.value);
  return matched?.image ?? props.product.images[0] ?? '/images/editorial/woman-coat-01.jpg';
});

const defaultSize = computed<ProductSize>(() => props.product.sizes[0] ?? 'M');
</script>

<template>
  <article class="z-card">
    <div class="z-card__media">
      <NuxtLink :to="`/product/${props.product.id}`" class="z-card__img-link">
        <AppImage :src="activeImage" :alt="props.product.title" aspect-ratio="3 / 4" />
      </NuxtLink>

      <div class="z-card__badges">
        <AppBadge v-if="props.product.discountPercentage" variant="danger">
          -%{{ props.product.discountPercentage }}
        </AppBadge>
        <AppBadge v-else-if="props.product.isNew" variant="dark">
          YENİ
        </AppBadge>
      </div>

      <button
        type="button"
        class="z-card__fav"
        :aria-label="props.isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        @click.stop="emit('toggleFavorite', props.product.id)"
      >
        <AppIcon name="heart" :size="16" :filled="props.isFavorite" />
      </button>

      <div class="z-card__actions">
        <button
          type="button"
          class="z-card__action-btn"
          @click.stop="emit('quickView', props.product.id)"
        >
          HIZLI BAKIŞ
        </button>
        <button
          type="button"
          class="z-card__action-btn z-card__action-btn--dark"
          @click.stop="emit('quickAdd', props.product, selectedColorName, defaultSize)"
        >
          + EKLE ({{ defaultSize }})
        </button>
      </div>
    </div>

    <div class="z-card__info">
      <div class="z-card__swatches">
        <button
          v-for="color in props.product.colors"
          :key="color.name"
          type="button"
          class="z-card__dot"
          :class="{ 'z-card__dot--active': selectedColorName === color.name }"
          :style="{ backgroundColor: color.hex }"
          :aria-label="color.name"
          :title="color.name"
          @click="selectedColorName = color.name"
        />
      </div>

      <NuxtLink :to="`/product/${props.product.id}`" class="z-card__title">
        {{ props.product.title }}
      </NuxtLink>

      <div class="z-card__price-row">
        <AppPrice
          :amount="props.product.price"
          size="sm"
          :highlight="Boolean(props.product.originalPrice)"
        />
        <AppPrice
          v-if="props.product.originalPrice"
          :amount="props.product.originalPrice"
          size="sm"
          strikethrough
          muted
        />
      </div>
    </div>
  </article>
</template>

<style scoped>
.z-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.z-card__media {
  position: relative;
  overflow: hidden;
  background-color: var(--color-surface);
}

.z-card__media:hover :deep(.z-image-frame__img) {
  transform: scale(1.03);
}

.z-card__badges {
  position: absolute;
  top: 10px;
  left: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.z-card__fav {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 32px;
  height: 32px;
  background-color: rgba(255, 255, 255, 0.88);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color var(--transition-fast);
}

.z-card__fav:hover {
  background-color: var(--color-bg);
}

.z-card__actions {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  opacity: 0;
  transform: translateY(6px);
  transition:
    opacity var(--transition-fast),
    transform var(--transition-fast);
}

.z-card__media:hover .z-card__actions,
.z-card__media:focus-within .z-card__actions {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 767px) {
  .z-card__actions {
    opacity: 1;
    transform: none;
  }
}

.z-card__action-btn {
  height: 34px;
  font-size: var(--text-2xs);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background-color: rgba(255, 255, 255, 0.94);
  color: var(--color-ink);
  border-top: 1px solid var(--color-border);
}

.z-card__action-btn--dark {
  background-color: var(--color-ink);
  color: var(--color-bg);
  border-top-color: var(--color-ink);
}

.z-card__info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.z-card__swatches {
  display: flex;
  align-items: center;
  gap: 6px;
}

.z-card__dot {
  width: 11px;
  height: 11px;
  border: 1px solid rgba(0, 0, 0, 0.2);
}

.z-card__dot--active {
  outline: 1px solid var(--color-ink);
  outline-offset: 2px;
}

.z-card__title {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  line-height: 1.35;
}

.z-card__title:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.z-card__price-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
