<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';
import { formatDate } from '~/utils/formatters';

useSeoMeta({
  title: 'Sipariş Detayı',
});

const route = useRoute();
const authStore = useAuthStore();
const { orders } = storeToRefs(authStore);

const order = computed(() =>
  orders.value.find((o) => o.id === String(route.params.id) || o.orderNumber === String(route.params.id)) ?? null,
);
</script>

<template>
  <section class="z-order-detail">
    <NuxtLink to="/account/orders" class="z-order-detail__back">
      <AppIcon name="arrow-left" :size="14" />
      SİPARİŞLERİME DÖN
    </NuxtLink>

    <EmptyState
      v-if="!order"
      title="SİPARİŞ BULUNAMADI"
      description="İstenen sipariş kaydı bulunamadı."
      icon="package"
      action-label="SİPARİŞLERE DÖN"
      action-to="/account/orders"
    />

    <template v-else>
      <div class="z-order-detail__head">
        <div>
          <h2 class="z-heading-section">{{ order.orderNumber }}</h2>
          <p class="z-order-detail__date">Sipariş Tarihi: {{ formatDate(order.createdAt) }}</p>
        </div>
        <OrderStatusBadge :status="order.status" />
      </div>

      <div class="z-order-detail__items">
        <div v-for="item in order.items" :key="item.id" class="z-order-detail__item">
          <img :src="item.image" :alt="item.title" class="z-order-detail__img">
          <div class="z-order-detail__item-info">
            <p class="z-order-detail__item-title">{{ item.title }}</p>
            <span class="z-order-detail__item-meta">
              {{ item.colorName }} · Beden {{ item.size }} · Adet {{ item.quantity }}
            </span>
          </div>
          <AppPrice :amount="item.price * item.quantity" size="sm" />
        </div>
      </div>

      <div class="z-order-detail__meta">
        <div class="z-order-detail__box">
          <h3>TESLİMAT ADRESİ</h3>
          <p>{{ order.shippingAddress.fullName }}</p>
          <p>{{ order.shippingAddress.addressLine }}</p>
          <p>{{ order.shippingAddress.district }} / {{ order.shippingAddress.city }}</p>
        </div>
        <div class="z-order-detail__box">
          <h3>ÖDEME VE TOPLAM</h3>
          <p>Kargo: {{ order.shippingMethod.title }}</p>
          <p>Toplam: <AppPrice :amount="order.total" size="md" /></p>
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.z-order-detail__back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  margin-bottom: 20px;
  text-decoration: underline;
}

.z-order-detail__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 20px;
}

.z-order-detail__date {
  font-size: var(--text-xs);
  color: var(--color-muted);
  margin-top: 4px;
}

.z-order-detail__items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.z-order-detail__item {
  display: grid;
  grid-template-columns: 56px 1fr auto;
  gap: 14px;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-border);
}

.z-order-detail__img {
  width: 56px;
  height: 72px;
  object-fit: cover;
  background-color: var(--color-surface);
}

.z-order-detail__item-title {
  font-size: var(--text-xs);
  font-weight: 500;
}

.z-order-detail__item-meta {
  font-size: var(--text-2xs);
  color: var(--color-muted);
}

.z-order-detail__meta {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 640px) {
  .z-order-detail__meta {
    grid-template-columns: 1fr 1fr;
  }
}

.z-order-detail__box {
  border: 1px solid var(--color-border);
  padding: 16px;
  font-size: var(--text-xs);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.z-order-detail__box h3 {
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  margin-bottom: 6px;
}
</style>
