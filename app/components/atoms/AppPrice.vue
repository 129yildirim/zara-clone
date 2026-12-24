<script setup lang="ts">
import { computed } from 'vue';
import { formatPrice } from '~/utils/formatters';

interface Props {
  amount: number;
  size?: 'sm' | 'md' | 'lg';
  strikethrough?: boolean;
  muted?: boolean;
  highlight?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  strikethrough: false,
  muted: false,
  highlight: false,
});

const formatted = computed(() => formatPrice(props.amount));
</script>

<template>
  <span
    class="z-price"
    :class="[
      `z-price--${props.size}`,
      {
        'z-price--strike': props.strikethrough,
        'z-price--muted': props.muted,
        'z-price--highlight': props.highlight,
      },
    ]"
  >
    {{ formatted }}
  </span>
</template>

<style scoped>
.z-price {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.03em;
  white-space: nowrap;
}

.z-price--sm {
  font-size: var(--text-xs);
}

.z-price--md {
  font-size: var(--text-base);
}

.z-price--lg {
  font-size: var(--text-lg);
  font-weight: 500;
}

.z-price--strike {
  text-decoration: line-through;
}

.z-price--muted {
  color: var(--color-muted);
}

.z-price--highlight {
  color: var(--color-danger);
  font-weight: 500;
}
</style>
