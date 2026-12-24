<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  block?: boolean;
  to?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  block: false,
  to: undefined,
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

function onClick(event: MouseEvent): void {
  if (props.disabled || props.loading) {
    event.preventDefault();
    return;
  }
  emit('click', event);
}
</script>

<template>
  <NuxtLink
    v-if="props.to"
    :to="props.to"
    class="z-btn"
    :class="[`z-btn--${props.variant}`, `z-btn--${props.size}`, { 'z-btn--block': props.block }]"
    @click="onClick"
  >
    <slot />
  </NuxtLink>
  <button
    v-else
    :type="props.type"
    :disabled="props.disabled || props.loading"
    class="z-btn"
    :class="[
      `z-btn--${props.variant}`,
      `z-btn--${props.size}`,
      { 'z-btn--block': props.block, 'z-btn--loading': props.loading },
    ]"
    @click="onClick"
  >
    <span v-if="props.loading" class="z-btn__dot" aria-hidden="true" />
    <slot />
  </button>
</template>

<style scoped>
.z-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: var(--text-xs);
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  border: 1px solid transparent;
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast),
    border-color var(--transition-fast),
    opacity var(--transition-fast);
  white-space: nowrap;
}

.z-btn--sm {
  height: 34px;
  padding-inline: 14px;
}

.z-btn--md {
  height: 44px;
  padding-inline: 22px;
}

.z-btn--lg {
  height: 52px;
  padding-inline: 30px;
}

.z-btn--block {
  width: 100%;
}

.z-btn--primary {
  background-color: var(--color-ink);
  color: var(--color-bg);
  border-color: var(--color-ink);
}

.z-btn--primary:hover:not(:disabled) {
  background-color: #2b2b2b;
}

.z-btn--secondary {
  background-color: var(--color-bg);
  color: var(--color-ink);
  border-color: var(--color-ink);
}

.z-btn--secondary:hover:not(:disabled) {
  background-color: var(--color-ink);
  color: var(--color-bg);
}

.z-btn--ghost {
  background-color: transparent;
  color: var(--color-ink);
  border-color: transparent;
  padding-inline: 8px;
}

.z-btn--ghost:hover:not(:disabled) {
  opacity: 0.65;
}

.z-btn--danger {
  background-color: var(--color-danger);
  color: var(--color-bg);
  border-color: var(--color-danger);
}

.z-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.z-btn__dot {
  width: 10px;
  height: 10px;
  border: 1.5px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: z-spin 0.7s linear infinite;
}

@keyframes z-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
