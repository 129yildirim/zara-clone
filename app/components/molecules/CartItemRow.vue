<script setup lang="ts">
import type { CartItem } from '~/types';

interface Props {
  item: CartItem;
  compact?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  compact: false,
});

const emit = defineEmits<{
  updateQuantity: [itemId: string, quantity: number];
  remove: [itemId: string];
}>();
</script>

<template>
  <article class="z-cart-row" :class="{ 'z-cart-row--compact': props.compact }">
    <NuxtLink :to="`/product/${props.item.productId}`" class="z-cart-row__img-link">
      <AppImage :src="props.item.image" :alt="props.item.title" aspect-ratio="3 / 4" />
    </NuxtLink>

    <div class="z-cart-row__body">
      <div class="z-cart-row__top">
        <div>
          <p class="z-cart-row__ref">{{ props.item.referenceCode }}</p>
          <NuxtLink :to="`/product/${props.item.productId}`" class="z-cart-row__title">
            {{ props.item.title }}
          </NuxtLink>
        </div>
        <button
          type="button"
          class="z-cart-row__remove"
          aria-label="Ürünü sepetten sil"
          @click="emit('remove', props.item.id)"
        >
          <AppIcon name="trash" :size="15" />
        </button>
      </div>

      <div class="z-cart-row__meta">
        <span>{{ props.item.colorName }}</span>
        <span>·</span>
        <span>BEDEN {{ props.item.size }}</span>
      </div>

      <div class="z-cart-row__bottom">
        <div class="z-cart-row__qty">
          <button
            type="button"
            class="z-cart-row__qty-btn"
            :disabled="props.item.quantity <= 1"
            aria-label="Azalt"
            @click="emit('updateQuantity', props.item.id, props.item.quantity - 1)"
          >
            <AppIcon name="minus" :size="12" />
          </button>
          <span class="z-cart-row__qty-val">{{ props.item.quantity }}</span>
          <button
            type="button"
            class="z-cart-row__qty-btn"
            :disabled="props.item.quantity >= props.item.maxStock"
            aria-label="Artır"
            @click="emit('updateQuantity', props.item.id, props.item.quantity + 1)"
          >
            <AppIcon name="plus" :size="12" />
          </button>
        </div>

        <AppPrice :amount="props.item.price * props.item.quantity" size="md" />
      </div>
    </div>
  </article>
</template>

<style scoped>
.z-cart-row {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 16px;
  padding-block: 18px;
  border-bottom: 1px solid var(--color-border);
}

.z-cart-row--compact {
  grid-template-columns: 74px 1fr;
  gap: 12px;
  padding-block: 14px;
}

.z-cart-row__body {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
}

.z-cart-row__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.z-cart-row__ref {
  font-size: var(--text-2xs);
  color: var(--color-muted);
  letter-spacing: 0.1em;
}

.z-cart-row__title {
  font-size: var(--text-sm);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.z-cart-row__remove {
  color: var(--color-muted);
  padding: 4px;
}

.z-cart-row__remove:hover {
  color: var(--color-ink);
}

.z-cart-row__meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  color: var(--color-muted);
  text-transform: uppercase;
}

.z-cart-row__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.z-cart-row__qty {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--color-border);
  height: 30px;
}

.z-cart-row__qty-btn {
  width: 28px;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.z-cart-row__qty-btn:disabled {
  opacity: 0.35;
}

.z-cart-row__qty-val {
  min-width: 26px;
  text-align: center;
  font-size: var(--text-xs);
}
</style>
