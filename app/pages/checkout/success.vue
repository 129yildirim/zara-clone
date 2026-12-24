<script setup lang="ts">
import { computed } from 'vue';

definePageMeta({
  layout: 'checkout',
});

useSeoMeta({
  title: 'Sipariş Onayı',
});

const route = useRoute();
const orderNumber = computed(() =>
  typeof route.query.order === 'string' ? route.query.order : 'ZRE-2026-0000',
);
</script>

<template>
  <div class="z-success">
    <AppIcon name="check-circle" :size="44" :stroke-width="1.2" />
    <p class="z-eyebrow">SİPARİŞİNİZ ALINDI</p>
    <h1 class="z-heading-display z-success__title">TEŞEKKÜR EDERİZ</h1>
    <p class="z-success__desc">
      <strong>{{ orderNumber }}</strong> numaralı siparişiniz başarıyla oluşturuldu (simülasyon).
    </p>
    <div class="z-success__actions">
      <AppButton to="/account/orders" variant="primary">
        SİPARİŞLERİMİ GÖRÜNTÜLE
      </AppButton>
      <AppButton to="/" variant="secondary">
        ALIŞVERİŞE DEVAM ET
      </AppButton>
    </div>
  </div>
</template>

<style scoped>
.z-success {
  max-width: 560px;
  margin: 48px auto;
  padding: 40px 24px;
  border: 1px solid var(--color-border);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.z-success__title {
  font-size: 2rem;
}

.z-success__desc {
  font-size: var(--text-sm);
  color: var(--color-ink-secondary);
}

.z-success__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-top: 8px;
}
</style>
