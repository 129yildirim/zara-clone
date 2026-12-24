<script setup lang="ts">
import { reactive } from 'vue';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';
import { isValidEmail, minLength } from '~/utils/validators';

definePageMeta({
  layout: 'auth',
  middleware: ['guest'],
});

useSeoMeta({
  title: 'Üye Ol',
});

const authStore = useAuthStore();
const { loading } = storeToRefs(authStore);
const { register } = useAuth();

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
});

const { errors, validateAll } = useFormValidation<typeof form>();

async function onSubmit(): Promise<void> {
  const ok = validateAll(form, {
    name: [(v) => (minLength(v, 2) ? true : 'Ad soyad en az 2 karakter olmalıdır.')],
    email: [(v) => (isValidEmail(v) ? true : 'Geçerli bir e-posta giriniz.')],
    password: [(v) => (minLength(v, 6) ? true : 'Şifre en az 6 karakter olmalıdır.')],
    confirmPassword: [(v) => (v === form.password ? true : 'Şifreler eşleşmiyor.')],
  });
  if (!ok) return;

  const success = await register(form.name, form.email, form.password);
  if (success) {
    await navigateTo('/account');
  }
}
</script>

<template>
  <div class="z-auth-card">
    <h1 class="z-heading-section">HESAP OLUŞTUR</h1>
    <p class="z-auth-card__sub">ZARÉ dünyasına katılın.</p>

    <form class="z-auth-card__form" @submit.prevent="onSubmit">
      <FormField label="AD SOYAD" for-id="reg-name" :error="errors.name" required>
        <AppInput id="reg-name" v-model="form.name" placeholder="Deniz Yılmaz" :has-error="Boolean(errors.name)" />
      </FormField>
      <FormField label="E-POSTA" for-id="reg-email" :error="errors.email" required>
        <AppInput id="reg-email" v-model="form.email" type="email" placeholder="ornek@zare.studio" :has-error="Boolean(errors.email)" />
      </FormField>
      <FormField label="ŞİFRE" for-id="reg-pass" :error="errors.password" required>
        <AppInput id="reg-pass" v-model="form.password" type="password" placeholder="••••••••" :has-error="Boolean(errors.password)" />
      </FormField>
      <FormField label="ŞİFRE TEKRAR" for-id="reg-pass2" :error="errors.confirmPassword" required>
        <AppInput id="reg-pass2" v-model="form.confirmPassword" type="password" placeholder="••••••••" :has-error="Boolean(errors.confirmPassword)" />
      </FormField>
      <AppButton type="submit" variant="primary" block :loading="loading">
        ÜYE OL
      </AppButton>
    </form>

    <AppDivider />

    <div class="z-auth-card__links">
      <NuxtLink to="/login">Zaten hesabınız var mı? Giriş Yapın</NuxtLink>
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
  text-underline-offset: 3px;
}
</style>
