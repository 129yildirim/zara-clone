<script setup lang="ts">
interface Props {
  modelValue: boolean;
  label?: string;
  id?: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  label: undefined,
  id: undefined,
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();

function onChange(event: Event): void {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.checked);
}
</script>

<template>
  <label :for="props.id" class="z-checkbox" :class="{ 'z-checkbox--disabled': props.disabled }">
    <input
      :id="props.id"
      type="checkbox"
      :checked="props.modelValue"
      :disabled="props.disabled"
      class="z-checkbox__input"
      @change="onChange"
    >
    <span class="z-checkbox__box" :class="{ 'z-checkbox__box--checked': props.modelValue }" />
    <span v-if="props.label || $slots.default" class="z-checkbox__text">
      <slot>{{ props.label }}</slot>
    </span>
  </label>
</template>

<style scoped>
.z-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;
  font-size: var(--text-sm);
}

.z-checkbox--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.z-checkbox__input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.z-checkbox__box {
  width: 16px;
  height: 16px;
  border: 1px solid var(--color-ink);
  background-color: var(--color-bg);
  position: relative;
  flex-shrink: 0;
  transition: background-color var(--transition-fast);
}

.z-checkbox__box--checked {
  background-color: var(--color-ink);
}

.z-checkbox__box--checked::after {
  content: '';
  position: absolute;
  left: 4px;
  top: 1px;
  width: 5px;
  height: 9px;
  border: solid var(--color-bg);
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}
</style>
