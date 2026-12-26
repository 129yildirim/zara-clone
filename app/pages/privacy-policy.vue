<script setup lang="ts">
useSeoMeta({
  title: 'Gizlilik Politikası',
  description: 'ZARÉ kişisel verilerin korunması ve gizlilik politikası.',
  ogTitle: 'Gizlilik Politikası | ZARÉ',
  ogDescription: 'ZARÉ kişisel verilerin korunması ve gizlilik politikası.',
  ogImage: '/images/editorial/woman-coat-01.jpg',
});
</script>

<template>
  <div class="z-container z-legal-page">
    <AppBreadcrumb :items="[{ label: 'GİZLİLİK POLİTİKASI' }]" />
    <article class="z-legal">
      <p class="z-eyebrow">YASAL BİLGİLENDİRME</p>
      <h1 class="z-heading-display z-legal__title">GİZLİLİK POLİTİKASI</h1>
      <p>
        ZARÉ platformu eğitim amaçlı bir e-ticaret ön yüz simülasyonudur. Hesap işlemleri Firebase
        Authentication ile yürütülür. Ödeme adımı simüle edilir ve gerçek kart bilgileri saklanmaz.
      </p>
      <p>
        Sepet, favoriler, adresler ve siparişler oturum durumuna göre tarayıcı depolamasında veya
        Firestore'daki kullanıcıya ait koleksiyonlarda tutulur. Hesap verileri kullanıcı kimliğiyle
        sınırlandırılır.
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
