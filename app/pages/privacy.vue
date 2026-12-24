<script setup lang="ts">
useSeoMeta({
  title: 'Gizlilik Politikası',
  description: 'ZARÉ kişisel verilerin korunması ve gizlilik politikası.',
});
</script>

<template>
  <div class="z-container z-legal-page">
    <AppBreadcrumb :items="[{ label: 'GİZLİLİK POLİTİKASI' }]" />
    <article class="z-legal">
      <p class="z-eyebrow">YASAL BİLGİLENDİRME</p>
      <h1 class="z-heading-display z-legal__title">GİZLİLİK POLİTİKASI</h1>
      <p>
        ZARÉ platformu yalnızca eğitim amaçlı bir ön yüz simülasyonudur. Kayıt ve oturum açma işlemleri
        Firebase Authentication üzerinden yürütülür; gerçek kredi kartı bilgisi saklanmaz.
      </p>
      <p>
        Sepet, favori ve adres verileri yalnızca oturum deneyimini sunmak amacıyla yerel depolama
        veya yapılandırılmış Firestore koleksiyonlarında tutulur.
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
