<script setup lang="ts">
import { reactive } from 'vue';
import { isValidEmail, minLength } from '~/utils/validators';

useSeoMeta({
  title: 'İletişim',
  description: 'ZARÉ müşteri hizmetleri ve stüdyo iletişim formu.',
});

const toast = useToast();
const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
});

const { errors, validateAll } = useFormValidation<typeof form>();

function submitContact(): void {
  const ok = validateAll(form, {
    name: [(v) => (minLength(v, 2) ? true : 'Ad soyad zorunludur.')],
    email: [(v) => (isValidEmail(v) ? true : 'Geçerli bir e-posta giriniz.')],
    subject: [(v) => (minLength(v, 3) ? true : 'Konu en az 3 karakter olmalıdır.')],
    message: [(v) => (minLength(v, 10) ? true : 'Mesajınız en az 10 karakter olmalıdır.')],
  });
  if (!ok) return;

  toast.success('Mesajınız alındı', 'En kısa sürede size dönüş yapılacaktır.');
  form.name = '';
  form.email = '';
  form.subject = '';
  form.message = '';
}
</script>

<template>
  <div class="z-container z-contact-page">
    <AppBreadcrumb :items="[{ label: 'İLETİŞİM' }]" />
    <div class="z-contact-grid">
      <div>
        <p class="z-eyebrow">MÜŞTERİ HİZMETLERİ</p>
        <h1 class="z-heading-display z-contact-title">BİZE ULAŞIN</h1>
        <p class="z-contact-desc">
          Siparişleriniz, koleksiyonlar veya mağaza deneyimi hakkında sorularınız için bize yazabilirsiniz.
        </p>
        <div class="z-contact-info">
          <p><AppIcon name="mail" :size="15" /> destek@zare.studio</p>
          <p><AppIcon name="phone" :size="15" /> +90 (212) 555 01 90</p>
          <p><AppIcon name="map-pin" :size="15" /> Nişantaşı, İstanbul</p>
        </div>
      </div>

      <form class="z-contact-form" @submit.prevent="submitContact">
        <FormField label="AD SOYAD" for-id="c-name" :error="errors.name" required>
          <AppInput id="c-name" v-model="form.name" :has-error="Boolean(errors.name)" />
        </FormField>
        <FormField label="E-POSTA" for-id="c-email" :error="errors.email" required>
          <AppInput id="c-email" v-model="form.email" type="email" :has-error="Boolean(errors.email)" />
        </FormField>
        <FormField label="KONU" for-id="c-subject" :error="errors.subject" required>
          <AppInput id="c-subject" v-model="form.subject" :has-error="Boolean(errors.subject)" />
        </FormField>
        <FormField label="MESAJINIZ" for-id="c-msg" :error="errors.message" required>
          <AppTextarea id="c-msg" v-model="form.message" :has-error="Boolean(errors.message)" />
        </FormField>
        <AppButton type="submit" variant="primary">GÖNDER</AppButton>
      </form>
    </div>
  </div>
</template>

<style scoped>
.z-contact-page {
  padding-bottom: 64px;
}

.z-contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 36px;
}

@media (min-width: 900px) {
  .z-contact-grid {
    grid-template-columns: 0.9fr 1.1fr;
  }
}

.z-contact-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  margin-block: 8px 14px;
}

.z-contact-desc {
  font-size: var(--text-sm);
  color: var(--color-ink-secondary);
  margin-bottom: 24px;
}

.z-contact-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: var(--text-xs);
}

.z-contact-info p {
  display: flex;
  align-items: center;
  gap: 10px;
}

.z-contact-form {
  border: 1px solid var(--color-border);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
</style>
