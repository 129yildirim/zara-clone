<script setup lang="ts">
interface Props {
  label: string;
  forId?: string;
  error?: string;
  hint?: string;
  required?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  forId: undefined,
  error: undefined,
  hint: undefined,
  required: false,
});
</script>

<template>
  <div class="z-field">
    <AppLabel :for-id="props.forId" :required="props.required">
      {{ props.label }}
    </AppLabel>
    <slot />
    <p v-if="props.error" class="z-field__error" role="alert">
      {{ props.error }}
    </p>
    <p v-else-if="props.hint" class="z-field__hint">
      {{ props.hint }}
    </p>
  </div>
</template>

<style scoped>
.z-field {
  display: flex;
  flex-direction: column;
}

.z-field__error {
  margin-top: 5px;
  font-size: var(--text-xs);
  color: var(--color-danger);
}

.z-field__hint {
  margin-top: 5px;
  font-size: var(--text-xs);
  color: var(--color-muted);
}
</style>
