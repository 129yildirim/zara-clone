<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  label: 'Yükleniyor',
});
</script>

<template>
  <span class="z-spinner" :class="`z-spinner--${props.size}`" role="status" :aria-label="props.label" />
</template>

<style scoped>
.z-spinner {
  display: inline-block;
  border: 1.5px solid var(--color-border);
  border-top-color: var(--color-ink);
  border-radius: 50%;
  animation: z-spinner-rot 0.75s linear infinite;
}

.z-spinner--sm {
  width: 16px;
  height: 16px;
}

.z-spinner--md {
  width: 24px;
  height: 24px;
}

.z-spinner--lg {
  width: 36px;
  height: 36px;
}

@keyframes z-spinner-rot {
  to {
    transform: rotate(360deg);
  }
}
</style>
