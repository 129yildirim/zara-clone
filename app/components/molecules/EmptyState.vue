<script setup lang="ts">
import type { IconName } from '~/components/atoms/AppIcon.vue';

interface Props {
  title: string;
  description: string;
  icon?: IconName;
  actionLabel?: string;
  actionTo?: string;
}

const props = withDefaults(defineProps<Props>(), {
  icon: 'bag',
  actionLabel: undefined,
  actionTo: undefined,
});

const emit = defineEmits<{
  action: [];
}>();
</script>

<template>
  <div class="z-empty">
    <AppIcon :name="props.icon" :size="32" :stroke-width="1.2" class="z-empty__icon" />
    <h2 class="z-empty__title">{{ props.title }}</h2>
    <p class="z-empty__desc">{{ props.description }}</p>
    <AppButton
      v-if="props.actionLabel"
      variant="primary"
      :to="props.actionTo"
      @click="emit('action')"
    >
      {{ props.actionLabel }}
    </AppButton>
  </div>
</template>

<style scoped>
.z-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 56px 20px;
  gap: 14px;
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
}

.z-empty__icon {
  color: var(--color-muted);
}

.z-empty__title {
  font-size: var(--text-md);
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.z-empty__desc {
  max-width: 420px;
  font-size: var(--text-sm);
  color: var(--color-muted);
}
</style>
