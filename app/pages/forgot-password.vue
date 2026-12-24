<script setup lang="ts">
import { reactive } from 'vue';
import { useAuthStore } from '~/stores/auth';
import { isValidEmail } from '~/utils/validators';

definePageMeta({
  layout: 'auth',
  middleware: ['guest'],
});

useSeoMeta({
  title: 'Şifremi Unuttum',
});

const authStore = useAuthStore();
const toast = useToast();
const form = reactive({ email: '' });
const { errors, validateAll } = useFormValidation<typeof form>();

async function onSubmit(): Promise<void> {
  const ok = validateAll(form, {
    email: [(v) => (isValidEmail(v) ? true : 'Geçerli bir e-posta giriniz.')],
  });
  if (!ok) return;
  await authStore.resetPassword(form.email);
  toast.success('Şifre sıfırlama bağlantısı gönderildi', form.email);
  await navigateTo('/login');
}
</script>

<template>
  <div class="z-auth-card">
    <h1 class="z-heading-section">ŞİFRE SIFIRLAMA</h1>
    <p class="z-auth-card__sub">E-posta adresinize sıfırlama bağlantısı göndereceğiz.</p>

    <form class="z-auth-card__form" @submit.prevent="onSubmit">
      <FormField label="E-POSTA" for-id="forgot-email" :error="errors.email" required>
        <AppInput id="forgot-email" v-model="form.email" type="email" placeholder="ornek@zare.studio" :has-error="Boolean(errors.email)" />
      </FormField>
      <AppButton type="submit" variant="primary" block>
        BAĞLANTI GÖNDER
      </AppButton>
    </form>

    <AppDivider />

    <div class="z-auth-card__links">
      <NuxtLink to="/login">Giriş sayfasına dön</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.z-auth-card {
  width: 100%;
  max-width: 440px;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  padding: 32px;
}

.z-auth-card__sub {
  font-size: var(--text-xs);
  color: var(--color-muted);
  margin: 6px 0 22px;
}

.z-auth-card__form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-auth-card__links {
  font-size: var(--text-xs);
}

.z-auth-card__links a {
  text-decoration: underline;
}
</style>
