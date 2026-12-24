<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useUiStore } from '~/stores/ui';
import { formatPrice } from '~/utils/formatters';

const uiStore = useUiStore();
const { miniCartOpen } = storeToRefs(uiStore);
const { items, isEmpty, summary, updateItemQuantity, removeFromCart } = useCart();

const progressPercent = computed(() => {
  const threshold = summary.value.freeShippingThreshold;
  const ratio = Math.min(1, summary.value.subtotal / threshold);
  return Math.round(ratio * 100);
});
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="miniCartOpen"
        class="z-cart-backdrop"
        @click="uiStore.closeMiniCart()"
      />
    </Transition>

    <Transition name="drawer-right">
      <aside
        v-if="miniCartOpen"
        class="z-mini-cart"
        aria-label="Mini alışveriş sepeti"
      >
        <div class="z-mini-cart__head">
          <h2 class="z-mini-cart__title">SEPETİM ({{ summary.itemCount }})</h2>
          <button
            type="button"
            class="z-mini-cart__close"
            aria-label="Sepeti kapat"
            @click="uiStore.closeMiniCart()"
          >
            <AppIcon name="close" :size="20" />
          </button>
        </div>

        <div v-if="!isEmpty" class="z-mini-cart__shipping">
          <p v-if="summary.remainingForFreeShipping > 0">
            Ücretsiz kargo için
            <strong>{{ formatPrice(summary.remainingForFreeShipping) }}</strong>
            tutarında ürün ekleyin.
          </p>
          <p v-else>
            Ücretsiz standart kargo hakkı kazandınız.
          </p>
          <div class="z-mini-cart__bar">
            <span class="z-mini-cart__bar-fill" :style="{ width: `${progressPercent}%` }" />
          </div>
        </div>

        <div class="z-mini-cart__body">
          <EmptyState
            v-if="isEmpty"
            title="SEPETİNİZ BOŞ"
            description="Yeni sezon kadın, erkek ve aksesuar koleksiyonlarını keşfedin."
            icon="bag"
            action-label="ALIŞVERİŞE BAŞLA"
            action-to="/category/woman-coats"
            @action="uiStore.closeMiniCart()"
          />

          <div v-else>
            <CartItemRow
              v-for="item in items"
              :key="item.id"
              :item="item"
              compact
              @update-quantity="updateItemQuantity"
              @remove="removeFromCart"
            />
          </div>
        </div>

        <div v-if="!isEmpty" class="z-mini-cart__foot">
          <div class="z-mini-cart__total-row">
            <span>ARA TOPLAM</span>
            <AppPrice :amount="summary.subtotal" size="md" />
          </div>
          <div class="z-mini-cart__actions">
            <AppButton to="/cart" variant="secondary" block @click="uiStore.closeMiniCart()">
              SEPETE GİT
            </AppButton>
            <AppButton to="/checkout" variant="primary" block @click="uiStore.closeMiniCart()">
              ÖDEMEYE GEÇ
            </AppButton>
          </div>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.z-cart-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  z-index: var(--z-overlay);
}

.z-mini-cart {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(440px, 100vw);
  background-color: var(--color-bg);
  z-index: var(--z-drawer);
  display: flex;
  flex-direction: column;
  border-left: 1px solid var(--color-border);
}

.z-mini-cart__head {
  height: var(--header-height);
  padding-inline: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
}

.z-mini-cart__title {
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.16em;
}

.z-mini-cart__shipping {
  padding: 12px 24px;
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  font-size: var(--text-xs);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.z-mini-cart__bar {
  height: 2px;
  background-color: var(--color-border);
  width: 100%;
}

.z-mini-cart__bar-fill {
  display: block;
  height: 100%;
  background-color: var(--color-ink);
  transition: width var(--transition-base);
}

.z-mini-cart__body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 24px;
}

.z-mini-cart__foot {
  padding: 18px 24px;
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-mini-cart__total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.12em;
}

.z-mini-cart__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
</style>
