<script setup lang="ts">
useSeoMeta({
  title: 'İade ve Değişim Koşulları',
  description: 'ZARÉ 30 gün ücretsiz iade ve değişim koşulları.',
});
</script>

<template>
  <div class="z-container z-legal-page">
    <AppBreadcrumb :items="[{ label: 'İADE VE DEĞİŞİM' }]" />
    <article class="z-legal">
      <p class="z-eyebrow">MÜŞTERİ HİZMETLERİ</p>
      <h1 class="z-heading-display z-legal__title">İADE VE DEĞİŞİM KOŞULLARI</h1>
      <p>
        Siparişinizi teslim aldığınız tarihten itibaren 30 gün içinde ücretsiz iade ve değişim talebinde
        bulunabilirsiniz. Ürünlerin kullanılmamış, yıkanmamış ve orijinal etiketlerinin üzerinde olması gerekir.
      </p>
      <p>
        İade onayı sonrası tutar, ödeme yönteminiz doğrultusunda 3-7 iş günü içerisinde hesabınıza yansıtılır.
      </p>
    </article>
  </div>
</template>

<style scoped>
.z-legal-page {
  padding-bottom: 64px;
}

.z-legal {
  max-width: 760px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-legal__title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
}

.z-legal p {
  font-size: var(--text-sm);
  color: var(--color-ink-secondary);
  line-height: 1.7;
}
</style>
