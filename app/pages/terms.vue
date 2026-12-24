<script setup lang="ts">
useSeoMeta({
  title: 'Kullanım Koşulları',
  description: 'ZARÉ web sitesi kullanım koşulları ve sorumluluk reddi.',
});
</script>

<template>
  <div class="z-container z-legal-page">
    <AppBreadcrumb :items="[{ label: 'KULLANIM KOŞULLARI' }]" />
    <article class="z-legal">
      <p class="z-eyebrow">YASAL BİLGİLENDİRME</p>
      <h1 class="z-heading-display z-legal__title">KULLANIM KOŞULLARI</h1>
      <p>
        Bu web uygulaması Web Programlama Dersi kapsamında geliştirilmiş ticari olmayan bir eğitim
        projesidir. Tüm ürün görselleri ve metinler örnek veri niteliğindedir.
      </p>
      <p>
        Gerçek satış, tahsilat veya kargo sevkiyatı yapılmamaktadır.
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
