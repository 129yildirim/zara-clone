<script setup lang="ts">
interface Props {
  spacing?: 'sm' | 'md' | 'lg';
}

const props = withDefaults(defineProps<Props>(), {
  spacing: 'md',
});
</script>

<template>
  <hr class="z-divider" :class="`z-divider--${props.spacing}`">
</template>

<style scoped>
.z-divider {
  border: 0;
  border-top: 1px solid var(--color-border);
  width: 100%;
}

.z-divider--sm {
  margin-block: 10px;
}

.z-divider--md {
  margin-block: 20px;
}

.z-divider--lg {
  margin-block: 36px;
}
</style>
