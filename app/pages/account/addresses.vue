<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';
import { useUiStore } from '~/stores/ui';

useSeoMeta({
  title: 'Adreslerim',
});

const authStore = useAuthStore();
const uiStore = useUiStore();
const { addresses } = storeToRefs(authStore);
const toast = useToast();

async function removeAddress(id: string): Promise<void> {
  await authStore.deleteAddress(id);
  toast.info('Adres silindi');
}
</script>

<template>
  <section class="z-acc-addr">
    <div class="z-acc-addr__head">
      <h2 class="z-heading-section">ADRESLERİM</h2>
      <AppButton variant="primary" size="sm" @click="uiStore.openAddressModal()">
        + YENİ ADRES EKLE
      </AppButton>
    </div>

    <EmptyState
      v-if="addresses.length === 0"
      title="KAYITLI ADRESİNİZ YOK"
      description="Hızlı teslimat için yeni bir adres ekleyebilirsiniz."
      icon="map-pin"
      action-label="ADRES EKLE"
      @action="uiStore.openAddressModal()"
    />

    <div v-else class="z-acc-addr__grid">
      <AddressCard
        v-for="addr in addresses"
        :key="addr.id"
        :address="addr"
        @edit="uiStore.openAddressModal($event)"
        @delete="removeAddress"
      />
    </div>
  </section>
</template>

<style scoped>
.z-acc-addr__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.z-acc-addr__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 768px) {
  .z-acc-addr__grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
