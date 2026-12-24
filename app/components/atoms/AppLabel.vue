<script setup lang="ts">
interface Props {
  forId?: string;
  required?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  forId: undefined,
  required: false,
});
</script>

<template>
  <label :for="props.forId" class="z-label">
    <slot />
    <span v-if="props.required" class="z-label__req" aria-hidden="true">*</span>
  </label>
</template>

<style scoped>
.z-label {
  display: inline-block;
  font-size: var(--text-xs);
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-ink);
  margin-bottom: 6px;
}

.z-label__req {
  color: var(--color-danger);
  margin-left: 3px;
}
</style>
