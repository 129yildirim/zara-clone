<script setup lang="ts">
interface Props {
  modelValue: string;
  value: string;
  name: string;
  label?: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  label: undefined,
  disabled: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

function onChange(): void {
  if (!props.disabled) {
    emit('update:modelValue', props.value);
  }
}
</script>

<template>
  <label class="z-radio" :class="{ 'z-radio--disabled': props.disabled }">
    <input
      type="radio"
      :name="props.name"
      :value="props.value"
      :checked="props.modelValue === props.value"
      :disabled="props.disabled"
      class="z-radio__input"
      @change="onChange"
    >
    <span class="z-radio__circle" :class="{ 'z-radio__circle--checked': props.modelValue === props.value }" />
    <span v-if="props.label || $slots.default" class="z-radio__text">
      <slot>{{ props.label }}</slot>
    </span>
  </label>
</template>

<style scoped>
.z-radio {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: var(--text-sm);
}

.z-radio--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.z-radio__input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.z-radio__circle {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 1px solid var(--color-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.z-radio__circle--checked::after {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--color-ink);
}
</style>
