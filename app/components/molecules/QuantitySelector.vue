<script setup lang="ts">
interface Props {
  modelValue: number;
  min?: number;
  max?: number;
}

const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: 99,
});

const emit = defineEmits<{
  'update:modelValue': [qty: number];
}>();

function decrement(): void {
  if (props.modelValue > props.min) {
    emit('update:modelValue', props.modelValue - 1);
  }
}

function increment(): void {
  if (props.modelValue < props.max) {
    emit('update:modelValue', props.modelValue + 1);
  }
}
</script>

<template>
  <div class="z-qty">
    <button
      type="button"
      class="z-qty__btn"
      :disabled="props.modelValue <= props.min"
      aria-label="Adedi azalt"
      @click="decrement"
    >
      <AppIcon name="minus" :size="13" />
    </button>
    <span class="z-qty__val">{{ props.modelValue }}</span>
    <button
      type="button"
      class="z-qty__btn"
      :disabled="props.modelValue >= props.max"
      aria-label="Adedi artır"
      @click="increment"
    >
      <AppIcon name="plus" :size="13" />
    </button>
  </div>
</template>

<style scoped>
.z-qty {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--color-border);
  height: 36px;
}

.z-qty__btn {
  width: 34px;
  height: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.z-qty__btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.z-qty__val {
  min-width: 34px;
  text-align: center;
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
}
</style>
