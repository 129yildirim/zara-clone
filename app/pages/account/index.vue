<script setup lang="ts">
import { reactive, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';
import { minLength } from '~/utils/validators';

useSeoMeta({
  title: 'Profilim',
});

const authStore = useAuthStore();
const { user } = storeToRefs(authStore);
const toast = useToast();

const form = reactive({
  displayName: '',
  phone: '',
  newsletterSubscribed: true,
});

watch(
  user,
  (u) => {
    if (u) {
      form.displayName = u.displayName;
      form.phone = u.phone ?? '';
      form.newsletterSubscribed = u.newsletterSubscribed;
    }
  },
  { immediate: true },
);

const { errors, validateAll } = useFormValidation<typeof form>();

async function saveProfile(): Promise<void> {
  const ok = validateAll(form, {
    displayName: [(v) => (minLength(v, 2) ? true : 'Ad soyad en az 2 karakter olmalıdır.')],
  });
  if (!ok) return;
  await authStore.updateUserProfile({
    displayName: form.displayName,
    phone: form.phone,
    newsletterSubscribed: form.newsletterSubscribed,
  });
  toast.success('Profil bilgileriniz güncellendi');
}
</script>

<template>
  <section class="z-acc-profile">
    <h2 class="z-heading-section">PROFİL BİLGİLERİM</h2>
    <p class="z-acc-profile__email">{{ user?.email }}</p>

    <form class="z-acc-profile__form" @submit.prevent="saveProfile">
      <FormField label="AD SOYAD" for-id="prof-name" :error="errors.displayName" required>
        <AppInput id="prof-name" v-model="form.displayName" :has-error="Boolean(errors.displayName)" />
      </FormField>
      <FormField label="TELEFON" for-id="prof-phone">
        <AppInput id="prof-phone" v-model="form.phone" placeholder="0532 555 01 90" />
      </FormField>
      <AppCheckbox v-model="form.newsletterSubscribed" label="Yeni sezon ve özel indirim bültenlerini almak istiyorum" />
      <div>
        <AppButton type="submit" variant="primary">BİLGİLERİ GÜNCELLE</AppButton>
      </div>
    </form>
  </section>
</template>

<style scoped>
.z-acc-profile__email {
  font-size: var(--text-xs);
  color: var(--color-muted);
  margin: 6px 0 24px;
}

.z-acc-profile__form {
  max-width: 480px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
