<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { storeToRefs } from 'pinia';
import type { ShippingMethodId, ShippingOption } from '~/types';
import { useAuthStore } from '~/stores/auth';
import { useUiStore } from '~/stores/ui';
import { maskCardNumber } from '~/utils/formatters';
import { isValidCardExpiry, isValidCardNumber, isValidCvc, minLength } from '~/utils/validators';

definePageMeta({
  layout: 'checkout',
  middleware: ['cart-not-empty'],
});

useSeoMeta({
  title: 'Ödeme Adımları',
});

const authStore = useAuthStore();
const uiStore = useUiStore();
const { addresses } = storeToRefs(authStore);
const { items, summary, promoCode, setShipping, clearAll } = useCart();
const toast = useToast();

const step = ref<1 | 2 | 3>(1);
const selectedAddressId = ref<string>(addresses.value[0]?.id ?? '');
const selectedShipping = ref<ShippingMethodId>('standard');
const submitting = ref(false);

const shippingOptions: ShippingOption[] = [
  { id: 'standard', title: 'Standart Kargo', subtitle: '2-4 iş günü · 3.000 TL üzeri ücretsiz', eta: '2-4 İş Günü', price: 99 },
  { id: 'express', title: 'Ekspres Kurye', subtitle: 'Ertesi iş günü teslimat', eta: '1 İş Günü', price: 199 },
  { id: 'store_pickup', title: 'Mağazadan Teslimat', subtitle: 'ZARÉ Nişantaşı / Zorlu Center', eta: 'Aynı Gün', price: 0 },
];

const paymentForm = reactive({
  method: 'card' as 'card' | 'cash_on_delivery',
  cardHolder: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
  acceptTerms: true,
});

const { errors, validateAll } = useFormValidation<typeof paymentForm>();

const chosenAddress = computed(
  () => addresses.value.find((a) => a.id === selectedAddressId.value) ?? addresses.value[0] ?? null,
);

function selectShipping(id: ShippingMethodId): void {
  selectedShipping.value = id;
  setShipping(id);
}

function goStep2(): void {
  if (!chosenAddress.value) {
    toast.error('Lütfen bir teslimat adresi seçin veya ekleyin.');
    uiStore.openAddressModal();
    return;
  }
  step.value = 2;
}

async function completeOrder(): Promise<void> {
  if (!chosenAddress.value) {
    step.value = 1;
    return;
  }

  if (paymentForm.method === 'card') {
    const ok = validateAll(paymentForm, {
      cardHolder: [(v) => (minLength(v, 3) ? true : 'Kart üzerindeki ad soyad zorunludur.')],
      cardNumber: [(v) => (isValidCardNumber(v) ? true : 'Geçerli bir kart numarası giriniz.')],
      expiry: [(v) => (isValidCardExpiry(v) ? true : 'AA/YY formatında geçerli tarih giriniz.')],
      cvc: [(v) => (isValidCvc(v) ? true : 'CVC 3 veya 4 haneli olmalıdır.')],
    });
    if (!ok) return;
  }

  submitting.value = true;
  try {
    const shippingOption = shippingOptions.find((s) => s.id === selectedShipping.value) ?? shippingOptions[0]!;
    const order = await authStore.createOrder({
      items: [...items.value],
      shippingAddress: {
        title: chosenAddress.value.title,
        fullName: chosenAddress.value.fullName,
        phone: chosenAddress.value.phone,
        city: chosenAddress.value.city,
        district: chosenAddress.value.district,
        postalCode: chosenAddress.value.postalCode,
        addressLine: chosenAddress.value.addressLine,
      },
      shippingMethod: shippingOption,
      payment: {
        method: paymentForm.method,
        ...(paymentForm.method === 'card'
          ? {
              cardHolder: paymentForm.cardHolder.toUpperCase(),
              cardLast4: maskCardNumber(paymentForm.cardNumber).slice(-4),
            }
          : {}),
      },
      subtotal: summary.value.subtotal,
      discount: summary.value.discount,
      shippingCost: summary.value.shipping,
      total: summary.value.total,
      ...(promoCode.value ? { promoCode: promoCode.value } : {}),
    });

    clearAll();
    await navigateTo(`/checkout/success?order=${order.orderNumber}`);
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <div class="z-checkout">
    <div class="z-checkout__steps">
      <button type="button" :class="{ active: step === 1 }" @click="step = 1">1. ADRES</button>
      <button type="button" :class="{ active: step === 2 }" @click="chosenAddress ? (step = 2) : undefined">2. KARGO</button>
      <button type="button" :class="{ active: step === 3 }">3. ÖDEME</button>
    </div>

    <div class="z-checkout__grid">
      <div class="z-checkout__main">
        <!-- STEP 1: ADDRESS -->
        <section v-if="step === 1" class="z-checkout__panel">
          <div class="z-checkout__panel-head">
            <h1 class="z-heading-section">TESLİMAT ADRESİ</h1>
            <AppButton variant="secondary" size="sm" @click="uiStore.openAddressModal()">
              + YENİ ADRES
            </AppButton>
          </div>

          <EmptyState
            v-if="addresses.length === 0"
            title="KAYITLI ADRESİNİZ YOK"
            description="Devam etmek için bir teslimat adresi ekleyin."
            icon="map-pin"
            action-label="ADRES EKLE"
            @action="uiStore.openAddressModal()"
          />

          <div v-else class="z-checkout__addr-list">
            <AddressCard
              v-for="addr in addresses"
              :key="addr.id"
              :address="addr"
              selectable
              :selected="(selectedAddressId || addresses[0]?.id) === addr.id"
              @select="selectedAddressId = $event"
              @edit="uiStore.openAddressModal($event)"
              @delete="authStore.deleteAddress($event)"
            />
          </div>

          <div class="z-checkout__next">
            <AppButton variant="primary" size="lg" @click="goStep2">
              KARGO SEÇİMİNE GEÇ
            </AppButton>
          </div>
        </section>

        <!-- STEP 2: SHIPPING -->
        <section v-else-if="step === 2" class="z-checkout__panel">
          <h1 class="z-heading-section">KARGO YÖNTEMİ</h1>
          <div class="z-checkout__ship-list">
            <button
              v-for="opt in shippingOptions"
              :key="opt.id"
              type="button"
              class="z-ship-option"
              :class="{ active: selectedShipping === opt.id }"
              @click="selectShipping(opt.id)"
            >
              <div>
                <strong>{{ opt.title }}</strong>
                <p>{{ opt.subtitle }}</p>
              </div>
              <span>{{ opt.price === 0 ? 'ÜCRETSİZ' : `${opt.price} TL` }}</span>
            </button>
          </div>
          <div class="z-checkout__nav-row">
            <AppButton variant="secondary" @click="step = 1">GERİ</AppButton>
            <AppButton variant="primary" @click="step = 3">ÖDEMEYE GEÇ</AppButton>
          </div>
        </section>

        <!-- STEP 3: PAYMENT -->
        <section v-else class="z-checkout__panel">
          <h1 class="z-heading-section">ÖDEME BİLGİLERİ (SİMÜLASYON)</h1>

          <div class="z-checkout__pay-methods">
            <AppRadio v-model="paymentForm.method" name="payMethod" value="card" label="Kredi / Banka Kartı" />
            <AppRadio v-model="paymentForm.method" name="payMethod" value="cash_on_delivery" label="Kapıda Ödeme" />
          </div>

          <form v-if="paymentForm.method === 'card'" class="z-checkout__pay-form" @submit.prevent="completeOrder">
            <FormField label="KART ÜZERİNDEKİ İSİM" for-id="pay-holder" :error="errors.cardHolder" required>
              <AppInput id="pay-holder" v-model="paymentForm.cardHolder" placeholder="DENİZ YILMAZ" :has-error="Boolean(errors.cardHolder)" />
            </FormField>
            <FormField label="KART NUMARASI" for-id="pay-num" :error="errors.cardNumber" required>
              <AppInput id="pay-num" v-model="paymentForm.cardNumber" placeholder="4242 4242 4242 4242" :has-error="Boolean(errors.cardNumber)" />
            </FormField>
            <div class="z-checkout__pay-row">
              <FormField label="SON KULLANMA (AA/YY)" for-id="pay-exp" :error="errors.expiry" required>
                <AppInput id="pay-exp" v-model="paymentForm.expiry" placeholder="12/28" :has-error="Boolean(errors.expiry)" />
              </FormField>
              <FormField label="CVC" for-id="pay-cvc" :error="errors.cvc" required>
                <AppInput id="pay-cvc" v-model="paymentForm.cvc" placeholder="123" :maxlength="4" :has-error="Boolean(errors.cvc)" />
              </FormField>
            </div>
            <div class="z-checkout__nav-row">
              <AppButton variant="secondary" @click="step = 2">GERİ</AppButton>
              <AppButton type="submit" variant="primary" size="lg" :loading="submitting">
                SİPARİŞİ ONAYLA
              </AppButton>
            </div>
          </form>

          <div v-else class="z-checkout__nav-row">
            <AppButton variant="secondary" @click="step = 2">GERİ</AppButton>
            <AppButton variant="primary" size="lg" :loading="submitting" @click="completeOrder">
              SİPARİŞİ ONAYLA
            </AppButton>
          </div>
        </section>
      </div>

      <CheckoutSummary :items="items" :summary="summary" :allow-promo="false" />
    </div>
  </div>
</template>

<style scoped>
.z-checkout__steps {
  display: flex;
  gap: 24px;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 14px;
  margin-bottom: 28px;
}

.z-checkout__steps button {
  font-size: var(--text-xs);
  letter-spacing: 0.14em;
  color: var(--color-muted);
}

.z-checkout__steps button.active {
  color: var(--color-ink);
  font-weight: 600;
}

.z-checkout__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
}

@media (min-width: 960px) {
  .z-checkout__grid {
    grid-template-columns: 1.4fr 0.8fr;
    align-items: start;
  }
}

.z-checkout__panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.z-checkout__panel-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.z-checkout__addr-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

.z-checkout__ship-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.z-ship-option {
  border: 1px solid var(--color-border);
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: left;
}

.z-ship-option.active {
  border-color: var(--color-ink);
  background-color: var(--color-surface);
}

.z-ship-option strong {
  font-size: var(--text-sm);
}

.z-ship-option p {
  font-size: var(--text-xs);
  color: var(--color-muted);
}

.z-checkout__pay-methods {
  display: flex;
  gap: 24px;
}

.z-checkout__pay-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-checkout__pay-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.z-checkout__next,
.z-checkout__nav-row {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}
</style>
