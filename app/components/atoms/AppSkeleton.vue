<script setup lang="ts">
interface Props {
  width?: string;
  height?: string;
  aspectRatio?: string;
}

const props = withDefaults(defineProps<Props>(), {
  width: '100%',
  height: '20px',
  aspectRatio: undefined,
});
</script>

<template>
  <div
    class="z-skeleton"
    :style="{
      width: props.width,
      height: props.aspectRatio ? 'auto' : props.height,
      aspectRatio: props.aspectRatio,
    }"
    aria-hidden="true"
  />
</template>

<style scoped>
.z-skeleton {
  background: linear-gradient(90deg, #f2f2f2 25%, #e6e6e6 50%, #f2f2f2 75%);
  background-size: 200% 100%;
  animation: z-shimmer 1.3s ease-in-out infinite;
}
</style>
