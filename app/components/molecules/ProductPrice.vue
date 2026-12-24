<script setup lang="ts">
interface Props {
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  size?: 'sm' | 'md' | 'lg';
}

const props = withDefaults(defineProps<Props>(), {
  originalPrice: undefined,
  discountPercentage: undefined,
  size: 'md',
});
</script>

<template>
  <div class="z-product-price">
    <AppPrice
      :amount="props.price"
      :size="props.size"
      :highlight="Boolean(props.originalPrice && props.originalPrice > props.price)"
    />
    <AppPrice
      v-if="props.originalPrice && props.originalPrice > props.price"
      :amount="props.originalPrice"
      size="sm"
      strikethrough
      muted
    />
    <AppBadge v-if="props.discountPercentage" variant="danger">
      -%{{ props.discountPercentage }}
    </AppBadge>
  </div>
</template>

<style scoped>
.z-product-price {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
