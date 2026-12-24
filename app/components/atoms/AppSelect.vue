<script setup lang="ts">
export interface SelectOption {
  label: string;
  value: string;
}

interface Props {
  modelValue: string;
  options: SelectOption[];
  id?: string;
  name?: string;
  placeholder?: string;
  disabled?: boolean;
  hasError?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  id: undefined,
  name: undefined,
  placeholder: undefined,
  disabled: false,
  hasError: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

function onChange(event: Event): void {
  const target = event.target as HTMLSelectElement;
  emit('update:modelValue', target.value);
}
</script>

<template>
  <select
    :id="props.id"
    :name="props.name"
    :value="props.modelValue"
    :disabled="props.disabled"
    class="z-select"
    :class="{ 'z-select--error': props.hasError }"
    @change="onChange"
  >
    <option v-if="props.placeholder" value="" disabled>
      {{ props.placeholder }}
    </option>
    <option v-for="opt in props.options" :key="opt.value" :value="opt.value">
      {{ opt.label }}
    </option>
  </select>
</template>

<style scoped>
.z-select {
  width: 100%;
  height: 44px;
  padding-inline: 12px;
  border: 1px solid var(--color-border);
  background-color: var(--color-bg);
  font-size: var(--text-base);
  color: var(--color-ink);
  cursor: pointer;
}

.z-select:focus {
  outline: none;
  border-color: var(--color-ink);
}

.z-select--error {
  border-color: var(--color-danger);
}
</style>
