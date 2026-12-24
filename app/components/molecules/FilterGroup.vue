<script setup lang="ts">
import { ref } from 'vue';

interface Props {
  title: string;
  defaultOpen?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  defaultOpen: true,
});

const open = ref(props.defaultOpen);
</script>

<template>
  <div class="z-filter-group">
    <button
      type="button"
      class="z-filter-group__head"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span>{{ props.title }}</span>
      <AppIcon :name="open ? 'chevron-up' : 'chevron-down'" :size="14" />
    </button>
    <div v-show="open" class="z-filter-group__body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.z-filter-group {
  border-bottom: 1px solid var(--color-border);
  padding-block: 14px;
}

.z-filter-group__head {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: var(--text-xs);
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.z-filter-group__body {
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
