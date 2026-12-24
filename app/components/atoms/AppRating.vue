<script setup lang="ts">
interface Props {
  value: number;
  max?: number;
}

const props = withDefaults(defineProps<Props>(), {
  max: 5,
});
</script>

<template>
  <span class="z-rating" :aria-label="`${props.value} / ${props.max}`">
    <span class="z-rating__star" aria-hidden="true">★</span>
    <span class="z-rating__val">{{ props.value.toFixed(1) }}</span>
  </span>
</template>

<style scoped>
.z-rating {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-xs);
  letter-spacing: 0.04em;
  color: var(--color-ink);
}

.z-rating__star {
  font-size: 12px;
  line-height: 1;
}
</style>
