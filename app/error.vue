<script setup lang="ts">
import type { NuxtError } from '#app';

interface Props {
  error: NuxtError;
}

const props = defineProps<Props>();

function handleClear(): void {
  clearError({ redirect: '/' });
}
</script>

<template>
  <div class="z-error-page">
    <p class="z-eyebrow">HATA {{ props.error?.statusCode ?? 404 }}</p>
    <h1 class="z-heading-display z-error-page__title">
      {{ props.error?.statusCode === 404 ? 'SAYFA BULUNAMADI' : 'BİR SORUN OLUŞTU' }}
    </h1>
    <p class="z-error-page__desc">
      {{ props.error?.statusMessage || 'Aradığınız sayfa taşınmış veya kaldırılmış olabilir.' }}
    </p>
    <AppButton variant="primary" @click="handleClear">
      ANA SAYFAYA DÖN
    </AppButton>
  </div>
</template>

<style scoped>
.z-error-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 24px;
  gap: 14px;
}

.z-error-page__title {
  font-size: clamp(2rem, 4vw, 3rem);
}

.z-error-page__desc {
  max-width: 440px;
  font-size: var(--text-sm);
  color: var(--color-muted);
}
</style>
