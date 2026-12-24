<script setup lang="ts">
interface Props {
  modelValue: string | number;
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'number';
  placeholder?: string;
  id?: string;
  name?: string;
  disabled?: boolean;
  hasError?: boolean;
  autocomplete?: string;
  maxlength?: number;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  id: undefined,
  name: undefined,
  disabled: false,
  hasError: false,
  autocomplete: undefined,
  maxlength: undefined,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  blur: [event: FocusEvent];
  focus: [event: FocusEvent];
}>();

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
}
</script>

<template>
  <input
    :id="props.id"
    :name="props.name"
    :type="props.type"
    :value="props.modelValue"
    :placeholder="props.placeholder"
    :disabled="props.disabled"
    :autocomplete="props.autocomplete"
    :maxlength="props.maxlength"
    class="z-input"
    :class="{ 'z-input--error': props.hasError }"
    @input="onInput"
    @blur="emit('blur', $event)"
    @focus="emit('focus', $event)"
  >
</template>

<style scoped>
.z-input {
  width: 100%;
  height: 44px;
  padding-inline: 12px;
  border: 1px solid var(--color-border);
  background-color: var(--color-bg);
  font-size: var(--text-base);
  color: var(--color-ink);
  transition: border-color var(--transition-fast);
}

.z-input::placeholder {
  color: var(--color-muted);
}

.z-input:focus {
  outline: none;
  border-color: var(--color-ink);
}

.z-input--error {
  border-color: var(--color-danger);
}

.z-input:disabled {
  background-color: var(--color-surface);
  cursor: not-allowed;
}
</style>
