<script setup lang="ts">
import { ref } from 'vue';

interface Props {
  src: string;
  alt: string;
  aspectRatio?: string;
  objectFit?: 'cover' | 'contain';
  loading?: 'lazy' | 'eager';
}

const props = withDefaults(defineProps<Props>(), {
  aspectRatio: '3 / 4',
  objectFit: 'cover',
  loading: 'lazy',
});

const failed = ref(false);

function onError(): void {
  failed.value = true;
}
</script>

<template>
  <div class="z-image-frame" :style="{ aspectRatio: props.aspectRatio }">
    <img
      v-if="!failed"
      :src="props.src"
      :alt="props.alt"
      :loading="props.loading"
      class="z-image-frame__img"
      :style="{ objectFit: props.objectFit }"
      @error="onError"
    >
    <div v-else class="z-image-frame__fallback">
      <span>ZARÉ</span>
    </div>
  </div>
</template>

<style scoped>
.z-image-frame {
  width: 100%;
  overflow: hidden;
  background-color: var(--color-surface);
  position: relative;
}

.z-image-frame__img {
  width: 100%;
  height: 100%;
  display: block;
  transition: transform var(--transition-slow);
}

.z-image-frame__fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: var(--text-md);
  letter-spacing: 0.25em;
  color: var(--color-muted);
}
</style>
