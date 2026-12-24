<script setup lang="ts">
interface Props {
  modelValue: string;
  placeholder?: string;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'NE ARIYORSUNUZ? (ÖR. KABAN, KETEN, BLAZER)',
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  submit: [query: string];
  clear: [];
}>();

function onSubmit(): void {
  emit('submit', props.modelValue);
}

function onClear(): void {
  emit('update:modelValue', '');
  emit('clear');
}
</script>

<template>
  <form class="z-search-bar" @submit.prevent="onSubmit">
    <AppIcon name="search" :size="16" class="z-search-bar__icon" />
    <AppInput
      :model-value="props.modelValue"
      type="search"
      :placeholder="props.placeholder"
      class="z-search-bar__input"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <button
      v-if="props.modelValue"
      type="button"
      class="z-search-bar__clear"
      aria-label="Aramayı temizle"
      @click="onClear"
    >
      <AppIcon name="close" :size="15" />
    </button>
    <AppButton type="submit" variant="primary" size="sm">
      ARA
    </AppButton>
  </form>
</template>

<style scoped>
.z-search-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--color-ink);
  padding-bottom: 6px;
}

.z-search-bar__icon {
  color: var(--color-muted);
}

.z-search-bar__input :deep(.z-input),
.z-search-bar__input {
  border: 0 !important;
  height: 36px;
  padding-inline: 4px;
}

.z-search-bar__clear {
  padding: 6px;
  color: var(--color-muted);
}
</style>
