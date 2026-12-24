<script setup lang="ts">
import { reactive } from 'vue';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';
import { useUiStore } from '~/stores/ui';
import { isValidEmail, minLength } from '~/utils/validators';

const uiStore = useUiStore();
const authStore = useAuthStore();
const { authModalOpen, authModalMode } = storeToRefs(uiStore);
const { loading } = storeToRefs(authStore);
const { login, register, loginGoogle } = useAuth();
const toast = useToast();

const form = reactive({
  name: '',
  email: '',
  password: '',
});

const { errors, validateAll, clearAllErrors } = useFormValidation<typeof form>();

function fillDemo(): void {
  form.email = 'demo@zare.studio';
  form.password = 'Demo1234!';
}

function switchMode(mode: 'login' | 'register' | 'forgot'): void {
  clearAllErrors();
  uiStore.authModalMode = mode;
}

async function onSubmit(): Promise<void> {
  if (authModalMode.value === 'login') {
    const ok = validateAll(form, {
      email: [(v) => (isValidEmail(v) ? true : 'Geçerli bir e-posta giriniz.')],
      password: [(v) => (minLength(v, 6) ? true : 'Şifre en az 6 karakter olmalıdır.')],
    });
    if (!ok) return;
    await login(form.email, form.password);
  } else if (authModalMode.value === 'register') {
    const ok = validateAll(form, {
      name: [(v) => (minLength(v, 2) ? true : 'Ad soyad en az 2 karakter olmalıdır.')],
      email: [(v) => (isValidEmail(v) ? true : 'Geçerli bir e-posta giriniz.')],
      password: [(v) => (minLength(v, 6) ? true : 'Şifre en az 6 karakter olmalıdır.')],
    });
    if (!ok) return;
    await register(form.name, form.email, form.password);
  } else {
    const ok = validateAll(form, {
      email: [(v) => (isValidEmail(v) ? true : 'Geçerli bir e-posta giriniz.')],
    });
    if (!ok) return;
    await authStore.resetPassword(form.email);
    toast.success('Şifre sıfırlama bağlantısı gönderildi', form.email);
    switchMode('login');
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="authModalOpen"
        class="z-auth-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Hesap oturumu"
        @click.self="uiStore.closeAuthModal()"
      >
        <div class="z-auth-modal">
          <div class="z-auth-modal__head">
            <h2 class="z-auth-modal__title">
              {{
                authModalMode === 'login'
                  ? 'OTURUM AÇ'
                  : authModalMode === 'register'
                    ? 'HESAP OLUŞTUR'
                    : 'ŞİFRE SIFIRLAMA'
              }}
            </h2>
            <button type="button" aria-label="Kapat" @click="uiStore.closeAuthModal()">
              <AppIcon name="close" :size="20" />
            </button>
          </div>

          <form class="z-auth-modal__form" @submit.prevent="onSubmit">
            <FormField
              v-if="authModalMode === 'register'"
              label="AD SOYAD"
              for-id="modal-name"
              :error="errors.name"
              required
            >
              <AppInput
                id="modal-name"
                v-model="form.name"
                placeholder="Deniz Yılmaz"
                :has-error="Boolean(errors.name)"
              />
            </FormField>

            <FormField label="E-POSTA" for-id="modal-email" :error="errors.email" required>
              <AppInput
                id="modal-email"
                v-model="form.email"
                type="email"
                placeholder="ornek@zare.studio"
                :has-error="Boolean(errors.email)"
              />
            </FormField>

            <FormField
              v-if="authModalMode !== 'forgot'"
              label="ŞİFRE"
              for-id="modal-password"
              :error="errors.password"
              required
            >
              <AppInput
                id="modal-password"
                v-model="form.password"
                type="password"
                placeholder="••••••••"
                :has-error="Boolean(errors.password)"
              />
            </FormField>

            <AppButton type="submit" variant="primary" block :loading="loading">
              {{
                authModalMode === 'login'
                  ? 'GİRİŞ YAP'
                  : authModalMode === 'register'
                    ? 'ÜYE OL'
                    : 'BAĞLANTI GÖNDER'
              }}
            </AppButton>

            <AppButton
              v-if="authModalMode === 'login'"
              variant="secondary"
              block
              @click="loginGoogle"
            >
              GOOGLE İLE DEVAM ET
            </AppButton>

            <button
              v-if="authModalMode === 'login'"
              type="button"
              class="z-auth-modal__demo"
              @click="fillDemo"
            >
              Test Hesabını Doldur (demo@zare.studio)
            </button>
          </form>

          <AppDivider />

          <div class="z-auth-modal__links">
            <button
              v-if="authModalMode !== 'login'"
              type="button"
              @click="switchMode('login')"
            >
              Zaten hesabım var · Giriş Yap
            </button>
            <button
              v-if="authModalMode !== 'register'"
              type="button"
              @click="switchMode('register')"
            >
              Yeni Hesap Oluştur
            </button>
            <button
              v-if="authModalMode === 'login'"
              type="button"
              @click="switchMode('forgot')"
            >
              Şifremi Unuttum
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.z-auth-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  background-color: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.z-auth-modal {
  width: 100%;
  max-width: 440px;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  padding: 28px;
}

.z-auth-modal__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 22px;
}

.z-auth-modal__title {
  font-size: var(--text-md);
  font-weight: 500;
  letter-spacing: 0.14em;
}

.z-auth-modal__form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-auth-modal__demo {
  font-size: var(--text-xs);
  color: var(--color-muted);
  text-decoration: underline;
  text-align: center;
}

.z-auth-modal__links {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  font-size: var(--text-xs);
}

.z-auth-modal__links button {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
