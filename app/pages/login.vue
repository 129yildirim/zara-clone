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
  title: 'Giriş Yap',
});

const route = useRoute();
const authStore = useAuthStore();
const { loading } = storeToRefs(authStore);
const { login, loginGoogle } = useAuth();

const form = reactive({
  email: '',
  password: '',
});

const { errors, validateAll } = useFormValidation<typeof form>();

function fillDemo(): void {
  form.email = 'demo@zare.studio';
  form.password = 'Demo1234!';
}

async function onSubmit(): Promise<void> {
  const ok = validateAll(form, {
    email: [(v) => (isValidEmail(v) ? true : 'Geçerli bir e-posta giriniz.')],
    password: [(v) => (minLength(v, 6) ? true : 'Şifre en az 6 karakter olmalıdır.')],
  });
  if (!ok) return;
  const success = await login(form.email, form.password);
  if (success) {
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/account';
    await navigateTo(redirect);
  }
}

async function onGoogle(): Promise<void> {
  const success = await loginGoogle();
  if (success) {
    await navigateTo('/account');
  }
}
</script>

<template>
  <div class="z-auth-card">
    <h1 class="z-heading-section">OTURUM AÇ</h1>
    <p class="z-auth-card__sub">ZARÉ hesabınıza giriş yapın.</p>

    <form class="z-auth-card__form" @submit.prevent="onSubmit">
      <FormField label="E-POSTA" for-id="login-email" :error="errors.email" required>
        <AppInput id="login-email" v-model="form.email" type="email" placeholder="ornek@zare.studio" :has-error="Boolean(errors.email)" />
      </FormField>
      <FormField label="ŞİFRE" for-id="login-pass" :error="errors.password" required>
        <AppInput id="login-pass" v-model="form.password" type="password" placeholder="••••••••" :has-error="Boolean(errors.password)" />
      </FormField>
      <AppButton type="submit" variant="primary" block :loading="loading">
        GİRİŞ YAP
      </AppButton>
      <AppButton variant="secondary" block @click="onGoogle">
        GOOGLE İLE DEVAM ET
      </AppButton>
      <button type="button" class="z-auth-card__demo" @click="fillDemo">
        Test Kullanıcısı Doldur (demo@zare.studio)
      </button>
    </form>

    <AppDivider />

    <div class="z-auth-card__links">
      <NuxtLink to="/forgot-password">Şifremi Unuttum</NuxtLink>
      <NuxtLink to="/register">Hesabınız yok mu? Üye Olun</NuxtLink>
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

.z-auth-card__demo {
  font-size: var(--text-xs);
  color: var(--color-muted);
  text-decoration: underline;
}

.z-auth-card__links {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: var(--text-xs);
}

.z-auth-card__links a {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
