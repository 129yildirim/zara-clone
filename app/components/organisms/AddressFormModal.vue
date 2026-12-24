<script setup lang="ts">
import { reactive, watch } from 'vue';
import { storeToRefs } from 'pinia';
import type { AddressFormPayload } from '~/types';
import { useAuthStore } from '~/stores/auth';
import { useUiStore } from '~/stores/ui';
import { isValidPhone, isValidPostalCode, minLength } from '~/utils/validators';

const uiStore = useUiStore();
const authStore = useAuthStore();
const { addressModalOpen, editingAddress } = storeToRefs(uiStore);
const toast = useToast();

const form = reactive<AddressFormPayload>({
  title: '',
  fullName: '',
  phone: '',
  city: '',
  district: '',
  postalCode: '',
  addressLine: '',
  isDefault: false,
});

const { errors, validateAll, clearAllErrors } = useFormValidation<AddressFormPayload>();

watch(
  [addressModalOpen, editingAddress],
  ([open, addr]) => {
    if (!open) return;
    clearAllErrors();
    if (addr) {
      form.title = addr.title;
      form.fullName = addr.fullName;
      form.phone = addr.phone;
      form.city = addr.city;
      form.district = addr.district;
      form.postalCode = addr.postalCode;
      form.addressLine = addr.addressLine;
      form.isDefault = addr.isDefault;
    } else {
      form.title = '';
      form.fullName = authStore.user?.displayName ?? '';
      form.phone = authStore.user?.phone ?? '';
      form.city = '';
      form.district = '';
      form.postalCode = '';
      form.addressLine = '';
      form.isDefault = false;
    }
  },
  { immediate: true },
);

async function onSubmit(): Promise<void> {
  const valid = validateAll(form, {
    title: [(v) => (minLength(v, 2) ? true : 'Adres başlığı zorunludur.')],
    fullName: [(v) => (minLength(v, 3) ? true : 'Ad soyad en az 3 karakter olmalıdır.')],
    phone: [(v) => (isValidPhone(v) ? true : 'Geçerli bir telefon numarası giriniz.')],
    city: [(v) => (minLength(v, 2) ? true : 'Şehir zorunludur.')],
    district: [(v) => (minLength(v, 2) ? true : 'İlçe zorunludur.')],
    postalCode: [(v) => (isValidPostalCode(v) ? true : 'Posta kodu 5 haneli olmalıdır.')],
    addressLine: [(v) => (minLength(v, 10) ? true : 'Açık adres en az 10 karakter olmalıdır.')],
  });
  if (!valid) return;

  await authStore.saveAddress({ ...form }, editingAddress.value?.id);
  toast.success(editingAddress.value ? 'Adres güncellendi' : 'Yeni adres eklendi');
  uiStore.closeAddressModal();
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="addressModalOpen"
        class="z-addr-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Adres formu"
        @click.self="uiStore.closeAddressModal()"
      >
        <div class="z-addr-modal">
          <div class="z-addr-modal__head">
            <h2>{{ editingAddress ? 'ADRESİ DÜZENLE' : 'YENİ ADRES EKLE' }}</h2>
            <button type="button" aria-label="Kapat" @click="uiStore.closeAddressModal()">
              <AppIcon name="close" :size="20" />
            </button>
          </div>

          <form class="z-addr-modal__form" @submit.prevent="onSubmit">
            <div class="z-addr-modal__row">
              <FormField label="ADRES BAŞLIĞI" for-id="addr-title" :error="errors.title" required>
                <AppInput id="addr-title" v-model="form.title" placeholder="Ev / İş" :has-error="Boolean(errors.title)" />
              </FormField>
              <FormField label="AD SOYAD" for-id="addr-name" :error="errors.fullName" required>
                <AppInput id="addr-name" v-model="form.fullName" placeholder="Deniz Yılmaz" :has-error="Boolean(errors.fullName)" />
              </FormField>
            </div>

            <div class="z-addr-modal__row">
              <FormField label="TELEFON" for-id="addr-phone" :error="errors.phone" required>
                <AppInput id="addr-phone" v-model="form.phone" placeholder="0532 555 01 90" :has-error="Boolean(errors.phone)" />
              </FormField>
              <FormField label="POSTA KODU" for-id="addr-zip" :error="errors.postalCode" required>
                <AppInput id="addr-zip" v-model="form.postalCode" placeholder="34357" :has-error="Boolean(errors.postalCode)" />
              </FormField>
            </div>

            <div class="z-addr-modal__row">
              <FormField label="İL" for-id="addr-city" :error="errors.city" required>
                <AppInput id="addr-city" v-model="form.city" placeholder="İstanbul" :has-error="Boolean(errors.city)" />
              </FormField>
              <FormField label="İLÇE" for-id="addr-district" :error="errors.district" required>
                <AppInput id="addr-district" v-model="form.district" placeholder="Beşiktaş" :has-error="Boolean(errors.district)" />
              </FormField>
            </div>

            <FormField label="AÇIK ADRES" for-id="addr-line" :error="errors.addressLine" required>
              <AppTextarea
                id="addr-line"
                v-model="form.addressLine"
                placeholder="Mahalle, sokak, bina ve daire numarası"
                :has-error="Boolean(errors.addressLine)"
              />
            </FormField>

            <AppCheckbox v-model="form.isDefault" label="Varsayılan teslimat adresi olarak kaydet" />

            <div class="z-addr-modal__foot">
              <AppButton variant="secondary" @click="uiStore.closeAddressModal()">
                VAZGEÇ
              </AppButton>
              <AppButton type="submit" variant="primary">
                KAYDET
              </AppButton>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.z-addr-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  background-color: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.z-addr-modal {
  width: 100%;
  max-width: 580px;
  max-height: 90vh;
  overflow-y: auto;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  padding: 28px;
}

.z-addr-modal__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.z-addr-modal__head h2 {
  font-size: var(--text-md);
  font-weight: 500;
  letter-spacing: 0.14em;
}

.z-addr-modal__form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-addr-modal__row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

@media (min-width: 640px) {
  .z-addr-modal__row {
    grid-template-columns: 1fr 1fr;
  }
}

.z-addr-modal__foot {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}
</style>
