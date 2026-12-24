<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';
import { formatDate } from '~/utils/formatters';

useSeoMeta({
  title: 'Siparişlerim',
});

const authStore = useAuthStore();
const { orders } = storeToRefs(authStore);
</script>

<template>
  <section class="z-orders">
    <h2 class="z-heading-section z-orders__title">SİPARİŞLERİM</h2>

    <EmptyState
      v-if="orders.length === 0"
      title="HENÜZ SİPARİŞİNİZ YOK"
      description="Yeni sezon koleksiyonundan ilk siparişinizi oluşturabilirsiniz."
      icon="package"
      action-label="ALIŞVERİŞE BAŞLA"
      action-to="/category/woman-coats"
    />

    <div v-else class="z-orders__list">
      <article v-for="order in orders" :key="order.id" class="z-order-card">
        <div class="z-order-card__top">
          <div>
            <p class="z-order-card__num">{{ order.orderNumber }}</p>
            <span class="z-order-card__date">{{ formatDate(order.createdAt) }}</span>
          </div>
          <OrderStatusBadge :status="order.status" />
        </div>

        <div class="z-order-card__bottom">
          <span class="z-order-card__count">{{ order.items.length }} parça ürün</span>
          <div class="z-order-card__right">
            <AppPrice :amount="order.total" size="md" />
            <AppButton :to="`/account/orders/${order.id}`" variant="secondary" size="sm">
              DETAY
            </AppButton>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.z-orders__title {
  margin-bottom: 20px;
}

.z-orders__list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-order-card {
  border: 1px solid var(--color-border);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-order-card__top,
.z-order-card__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.z-order-card__num {
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: 0.08em;
}

.z-order-card__date,
.z-order-card__count {
  font-size: var(--text-xs);
  color: var(--color-muted);
}

.z-order-card__right {
  display: flex;
  align-items: center;
  gap: 14px;
}
</style>
