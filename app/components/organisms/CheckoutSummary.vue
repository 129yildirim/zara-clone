<script setup lang="ts">
import { ref } from 'vue';
import type { CartItem, CartSummary } from '~/types';

interface Props {
  items: CartItem[];
  summary: CartSummary;
  promoCode?: string;
  allowPromo?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  promoCode: '',
  allowPromo: true,
});

const { applyPromo } = useCart();
const codeInput = ref(props.promoCode);

function submitPromo(): void {
  applyPromo(codeInput.value);
}
</script>

<template>
  <aside class="z-summary" aria-label="Sipariş özeti">
    <h2 class="z-summary__title">SİPARİŞ ÖZETİ</h2>

    <div class="z-summary__items">
      <div v-for="item in props.items" :key="item.id" class="z-summary__item">
        <div class="z-summary__item-info">
          <p class="z-summary__item-name">{{ item.title }}</p>
          <span class="z-summary__item-meta">
            {{ item.colorName }} · {{ item.size }} · x{{ item.quantity }}
          </span>
        </div>
        <AppPrice :amount="item.price * item.quantity" size="sm" />
      </div>
    </div>

    <form v-if="props.allowPromo" class="z-summary__promo" @submit.prevent="submitPromo">
      <AppInput
        v-model="codeInput"
        placeholder="PROMOSYON KODU (ZARE10 / STUDIO20)"
      />
      <AppButton type="submit" variant="secondary" size="md">
        UYGULA
      </AppButton>
    </form>

    <AppDivider spacing="sm" />

    <dl class="z-summary__lines">
      <div class="z-summary__line">
        <dt>Ara Toplam</dt>
        <dd><AppPrice :amount="props.summary.subtotal" size="sm" /></dd>
      </div>
      <div v-if="props.summary.discount > 0" class="z-summary__line z-summary__line--discount">
        <dt>Promosyon İndirimi</dt>
        <dd>-<AppPrice :amount="props.summary.discount" size="sm" highlight /></dd>
      </div>
      <div class="z-summary__line">
        <dt>Kargo</dt>
        <dd>
          <span v-if="props.summary.shipping === 0">ÜCRETSİZ</span>
          <AppPrice v-else :amount="props.summary.shipping" size="sm" />
        </dd>
      </div>
    </dl>

    <AppDivider spacing="sm" />

    <div class="z-summary__total">
      <span>TOPLAM (KDV DAHİL)</span>
      <AppPrice :amount="props.summary.total" size="lg" />
    </div>
  </aside>
</template>

<style scoped>
.z-summary {
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-summary__title {
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.16em;
}

.z-summary__items {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 240px;
  overflow-y: auto;
}

.z-summary__item {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: var(--text-xs);
}

.z-summary__item-name {
  font-weight: 500;
}

.z-summary__item-meta {
  color: var(--color-muted);
  font-size: var(--text-2xs);
  text-transform: uppercase;
}

.z-summary__promo {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
}

.z-summary__lines {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: var(--text-xs);
}

.z-summary__line {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.z-summary__total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.12em;
}
</style>
