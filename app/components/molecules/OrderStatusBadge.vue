<script setup lang="ts">
import { computed } from 'vue';
import type { OrderStatus } from '~/types';
import { getOrderStatusLabel } from '~/utils/formatters';

interface Props {
  status: OrderStatus;
}

const props = defineProps<Props>();

const badgeVariant = computed<'success' | 'dark' | 'danger' | 'outline'>(() => {
  switch (props.status) {
    case 'delivered':
      return 'success';
    case 'cancelled':
      return 'danger';
    case 'shipped':
    case 'preparing':
      return 'dark';
    default:
      return 'outline';
  }
});
</script>

<template>
  <AppBadge :variant="badgeVariant">
    {{ getOrderStatusLabel(props.status) }}
  </AppBadge>
</template>
