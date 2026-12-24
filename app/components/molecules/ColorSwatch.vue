<script setup lang="ts">
import type { ProductColor } from '~/types';

interface Props {
  colors: ProductColor[];
  modelValue: string;
  compact?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  compact: false,
});

const emit = defineEmits<{
  'update:modelValue': [colorName: string];
}>();
</script>

<template>
  <div class="z-swatches" :class="{ 'z-swatches--compact': props.compact }">
    <button
      v-for="color in props.colors"
      :key="color.name"
      type="button"
      class="z-swatch"
      :class="{ 'z-swatch--active': props.modelValue === color.name }"
      :aria-label="`Renk: ${color.name}`"
      :title="color.name"
      @click.stop="emit('update:modelValue', color.name)"
    >
      <span class="z-swatch__dot" :style="{ backgroundColor: color.hex }" />
    </button>
    <span v-if="!props.compact" class="z-swatches__label">{{ props.modelValue }}</span>
  </div>
</template>

<style scoped>
.z-swatches {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.z-swatch {
  width: 22px;
  height: 22px;
  padding: 2px;
  border: 1px solid transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color var(--transition-fast);
}

.z-swatches--compact .z-swatch {
  width: 16px;
  height: 16px;
  padding: 1px;
}

.z-swatch--active {
  border-color: var(--color-ink);
}

.z-swatch__dot {
  width: 100%;
  height: 100%;
  display: block;
  border: 1px solid rgba(0, 0, 0, 0.14);
}

.z-swatches__label {
  font-size: var(--text-xs);
  color: var(--color-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
</style>
