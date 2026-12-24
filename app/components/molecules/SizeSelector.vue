<script setup lang="ts">
import type { ProductSize } from '~/types';

interface Props {
  sizes: ProductSize[];
  modelValue: ProductSize | '';
  unavailableSizes?: ProductSize[];
}

const props = withDefaults(defineProps<Props>(), {
  unavailableSizes: () => [],
});

const emit = defineEmits<{
  'update:modelValue': [size: ProductSize];
}>();

function isUnavailable(size: ProductSize): boolean {
  return props.unavailableSizes.includes(size);
}
</script>

<template>
  <div class="z-sizes" role="radiogroup" aria-label="Beden seçimi">
    <button
      v-for="size in props.sizes"
      :key="size"
      type="button"
      class="z-size-btn"
      :class="{
        'z-size-btn--active': props.modelValue === size,
        'z-size-btn--disabled': isUnavailable(size),
      }"
      :disabled="isUnavailable(size)"
      @click="emit('update:modelValue', size)"
    >
      {{ size }}
    </button>
  </div>
</template>

<style scoped>
.z-sizes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(56px, 1fr));
  gap: 8px;
}

.z-size-btn {
  height: 40px;
  border: 1px solid var(--color-border);
  font-size: var(--text-xs);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background-color: var(--color-bg);
  color: var(--color-ink);
  transition: all var(--transition-fast);
}

.z-size-btn:hover:not(:disabled) {
  border-color: var(--color-ink);
}

.z-size-btn--active {
  background-color: var(--color-ink);
  color: var(--color-bg);
  border-color: var(--color-ink);
}

.z-size-btn--disabled {
  opacity: 0.35;
  text-decoration: line-through;
  cursor: not-allowed;
}
</style>
