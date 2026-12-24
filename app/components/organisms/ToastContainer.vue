<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useUiStore } from '~/stores/ui';

const uiStore = useUiStore();
const { toasts } = storeToRefs(uiStore);
</script>

<template>
  <div class="z-toast-stack" aria-live="polite" aria-atomic="true">
    <TransitionGroup name="fade">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="z-toast"
        :class="`z-toast--${toast.type}`"
      >
        <div class="z-toast__content">
          <strong class="z-toast__title">{{ toast.title }}</strong>
          <p v-if="toast.description" class="z-toast__desc">
            {{ toast.description }}
          </p>
        </div>
        <button
          type="button"
          class="z-toast__close"
          aria-label="Bildirimi kapat"
          @click="uiStore.removeToast(toast.id)"
        >
          <AppIcon name="close" :size="14" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.z-toast-stack {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 360px;
  width: calc(100vw - 32px);
  pointer-events: none;
}

.z-toast {
  pointer-events: auto;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  background-color: var(--color-ink);
  color: var(--color-bg);
  border: 1px solid var(--color-ink);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.16);
}

.z-toast--error {
  background-color: var(--color-danger);
  border-color: var(--color-danger);
}

.z-toast__content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.z-toast__title {
  font-size: var(--text-xs);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.z-toast__desc {
  font-size: var(--text-xs);
  opacity: 0.85;
}

.z-toast__close {
  color: inherit;
  opacity: 0.7;
  padding: 2px;
}

.z-toast__close:hover {
  opacity: 1;
}
</style>
