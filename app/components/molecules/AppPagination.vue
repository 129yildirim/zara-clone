<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  page: number;
  totalPages: number;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  change: [page: number];
}>();

const visiblePages = computed(() => {
  const pages: number[] = [];
  const start = Math.max(1, props.page - 2);
  const end = Math.min(props.totalPages, props.page + 2);
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }
  return pages;
});
</script>

<template>
  <nav v-if="props.totalPages > 1" class="z-pagination" aria-label="Sayfalama">
    <AppButton
      variant="secondary"
      size="sm"
      :disabled="props.page <= 1"
      @click="emit('change', props.page - 1)"
    >
      <AppIcon name="chevron-left" :size="14" />
      ÖNCEKİ
    </AppButton>

    <div class="z-pagination__pages">
      <button
        v-for="p in visiblePages"
        :key="p"
        type="button"
        class="z-pagination__num"
        :class="{ 'z-pagination__num--active': p === props.page }"
        @click="emit('change', p)"
      >
        {{ p }}
      </button>
    </div>

    <AppButton
      variant="secondary"
      size="sm"
      :disabled="props.page >= props.totalPages"
      @click="emit('change', props.page + 1)"
    >
      SONRAKİ
      <AppIcon name="chevron-right" :size="14" />
    </AppButton>
  </nav>
</template>

<style scoped>
.z-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding-block: 36px;
}

.z-pagination__pages {
  display: flex;
  align-items: center;
  gap: 6px;
}

.z-pagination__num {
  width: 34px;
  height: 34px;
  font-size: var(--text-xs);
  border: 1px solid transparent;
  transition: all var(--transition-fast);
}

.z-pagination__num:hover {
  border-color: var(--color-border);
}

.z-pagination__num--active {
  border-color: var(--color-ink);
  background-color: var(--color-ink);
  color: var(--color-bg);
}
</style>
