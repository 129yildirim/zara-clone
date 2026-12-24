<script setup lang="ts">
import { ref } from 'vue';

useSeoMeta({
  title: 'Sıkça Sorulan Sorular',
  description: 'ZARÉ sipariş, kargo, iade, değişim ve beden rehberi hakkında sıkça sorulan sorular.',
});

const openIndex = ref<number | null>(0);

const faqs = [
  {
    q: 'Siparişim ne zaman kargoya verilir?',
    a: 'Standart kargo siparişleri 24 saat içinde hazırlanır ve 2-4 iş günü içerisinde adresinize teslim edilir.',
  },
  {
    q: 'Ücretsiz kargo limiti nedir?',
    a: '3.000 TL ve üzeri tüm standart kargo siparişlerinizde kargo ücreti alınmaz. Mağazadan teslimat her tutarda ücretsizdir.',
  },
  {
    q: 'İade ve değişim süresi kaç gündür?',
    a: 'Teslim tarihinden itibaren 30 gün içerisinde kullanılmamış ve etiketi çıkarılmamış ürünleri ücretsiz iade edebilirsiniz.',
  },
  {
    q: 'Ödeme ve sipariş adımları gerçek midir?',
    a: 'Hayır. Bu proje eğitim amaçlı bir ön yüz simülasyonudur; gerçek ödeme veya kart çekimi yapılmaz.',
  },
];
</script>

<template>
  <div class="z-container z-faq-page">
    <AppBreadcrumb :items="[{ label: 'SIKÇA SORULAN SORULAR' }]" />
    <div class="z-faq-wrap">
      <p class="z-eyebrow">YARDIM MERKEZİ</p>
      <h1 class="z-heading-display z-faq-title">SIKÇA SORULAN SORULAR</h1>

      <div class="z-faq-list">
        <div v-for="(item, idx) in faqs" :key="item.q" class="z-faq-item">
          <button
            type="button"
            class="z-faq-q"
            :aria-expanded="openIndex === idx"
            @click="openIndex = openIndex === idx ? null : idx"
          >
            <span>{{ item.q }}</span>
            <AppIcon :name="openIndex === idx ? 'chevron-up' : 'chevron-down'" :size="16" />
          </button>
          <p v-show="openIndex === idx" class="z-faq-a">{{ item.a }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.z-faq-page {
  padding-bottom: 64px;
}

.z-faq-wrap {
  max-width: 760px;
}

.z-faq-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  margin-block: 8px 28px;
}

.z-faq-item {
  border-bottom: 1px solid var(--color-border);
}

.z-faq-q {
  width: 100%;
  padding-block: 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: left;
  font-size: var(--text-sm);
  font-weight: 500;
}

.z-faq-a {
  padding-bottom: 18px;
  font-size: var(--text-sm);
  color: var(--color-ink-secondary);
  line-height: 1.6;
}
</style>
