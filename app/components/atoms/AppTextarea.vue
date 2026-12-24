<script setup lang="ts">
interface Props {
  modelValue: string;
  id?: string;
  name?: string;
  rows?: number;
  placeholder?: string;
  disabled?: boolean;
  hasError?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  id: undefined,
  name: undefined,
  rows: 4,
  placeholder: '',
  disabled: false,
  hasError: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

function onInput(event: Event): void {
  const target = event.target as HTMLTextAreaElement;
  emit('update:modelValue', target.value);
}
</script>

<template>
  <textarea
    :id="props.id"
    :name="props.name"
    :rows="props.rows"
    :value="props.modelValue"
    :placeholder="props.placeholder"
    :disabled="props.disabled"
    class="z-textarea"
    :class="{ 'z-textarea--error': props.hasError }"
    @input="onInput"
  />
</template>

<style scoped>
.z-textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--color-border);
  background-color: var(--color-bg);
  font-size: var(--text-base);
  resize: vertical;
}

.z-textarea:focus {
  outline: none;
  border-color: var(--color-ink);
}

.z-textarea--error {
  border-color: var(--color-danger);
}
</style>
