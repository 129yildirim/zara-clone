<script setup lang="ts">
interface Props {
  variant?: 'default' | 'dark' | 'danger' | 'outline' | 'success';
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
});
</script>

<template>
  <span class="z-badge" :class="`z-badge--${props.variant}`">
    <slot />
  </span>
</template>

<style scoped>
.z-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 8px;
  font-size: var(--text-2xs);
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  line-height: 1.2;
}

.z-badge--default {
  background-color: var(--color-surface);
  color: var(--color-ink);
}

.z-badge--dark {
  background-color: var(--color-ink);
  color: var(--color-bg);
}

.z-badge--danger {
  background-color: var(--color-danger);
  color: var(--color-bg);
}

.z-badge--success {
  background-color: var(--color-success);
  color: var(--color-bg);
}

.z-badge--outline {
  border: 1px solid var(--color-border-dark);
  color: var(--color-ink);
}
</style>
