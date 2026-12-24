<script setup lang="ts">
interface Props {
  active?: boolean;
  removable?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  active: false,
  removable: false,
});

const emit = defineEmits<{
  click: [];
  remove: [];
}>();
</script>

<template>
  <button
    type="button"
    class="z-tag"
    :class="{ 'z-tag--active': props.active }"
    @click="emit('click')"
  >
    <slot />
    <span
      v-if="props.removable"
      class="z-tag__x"
      aria-label="Kaldır"
      @click.stop="emit('remove')"
    >
      ×
    </span>
  </button>
</template>

<style scoped>
.z-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  font-size: var(--text-xs);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border: 1px solid var(--color-border);
  background-color: var(--color-bg);
  color: var(--color-ink);
  transition: all var(--transition-fast);
}

.z-tag:hover {
  border-color: var(--color-ink);
}

.z-tag--active {
  background-color: var(--color-ink);
  color: var(--color-bg);
  border-color: var(--color-ink);
}

.z-tag__x {
  font-size: 14px;
  line-height: 1;
}
</style>
