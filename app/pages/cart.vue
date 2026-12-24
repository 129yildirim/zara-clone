<script setup lang="ts">
useSeoMeta({
  title: 'Alışveriş Sepeti',
  description: 'ZARÉ alışveriş sepetiniz.',
});

const { items, isEmpty, summary, promoCode, updateItemQuantity, removeFromCart, clearAll } = useCart();
</script>

<template>
  <div class="z-container z-cart-page">
    <AppBreadcrumb :items="[{ label: 'SEPETİM' }]" />

    <div class="z-cart-page__head">
      <h1 class="z-heading-display z-cart-page__title">ALIŞVERİŞ SEPETİ ({{ summary.itemCount }})</h1>
      <button v-if="!isEmpty" type="button" class="z-cart-page__clear" @click="clearAll">
        SEPETİ BOŞALT
      </button>
    </div>

    <EmptyState
      v-if="isEmpty"
      title="SEPETİNİZ ŞU AN BOŞ"
      description="Yeni sezon koleksiyonundan parçalar ekleyerek alışverişe başlayabilirsiniz."
      icon="bag"
      action-label="KOLEKSİYONU KEŞFET"
      action-to="/category/woman-coats"
    />

    <div v-else class="z-cart-page__grid">
      <div class="z-cart-page__items">
        <CartItemRow
          v-for="item in items"
          :key="item.id"
          :item="item"
          @update-quantity="updateItemQuantity"
          @remove="removeFromCart"
        />
      </div>

      <div class="z-cart-page__aside">
        <CheckoutSummary :items="items" :summary="summary" :promo-code="promoCode" />
        <AppButton to="/checkout" variant="primary" size="lg" block>
          ÖDEME ADIMINA GEÇ
        </AppButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.z-cart-page {
  padding-bottom: 64px;
}

.z-cart-page__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 24px;
}

.z-cart-page__title {
  font-size: clamp(1.5rem, 3vw, 2.25rem);
}

.z-cart-page__clear {
  font-size: var(--text-2xs);
  letter-spacing: 0.12em;
  text-decoration: underline;
  color: var(--color-muted);
}

.z-cart-page__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
}

@media (min-width: 960px) {
  .z-cart-page__grid {
    grid-template-columns: 1.4fr 0.8fr;
    align-items: start;
  }
}

.z-cart-page__aside {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
</style>
