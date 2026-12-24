<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';
import { useUiStore } from '~/stores/ui';
import { minLength } from '~/utils/validators';

interface Props {
  productId: string;
  productTitle: string;
  averageRating: number;
}

const props = defineProps<Props>();

const authStore = useAuthStore();
const uiStore = useUiStore();
const { isAuthenticated } = storeToRefs(authStore);
const toast = useToast();

const showForm = ref(false);
const reviews = computed(() => authStore.getReviewsByProduct(props.productId));

const form = reactive({
  rating: '5',
  fit: 'true_to_size' as 'small' | 'true_to_size' | 'large',
  title: '',
  comment: '',
});

const { errors, validateAll } = useFormValidation<typeof form>();

async function submitReview(): Promise<void> {
  const ok = validateAll(form, {
    title: [(v) => (minLength(v, 3) ? true : 'Başlık en az 3 karakter olmalıdır.')],
    comment: [(v) => (minLength(v, 10) ? true : 'Yorumunuz en az 10 karakter olmalıdır.')],
  });
  if (!ok) return;

  await authStore.addReview({
    productId: props.productId,
    productTitle: props.productTitle,
    rating: Number(form.rating),
    fit: form.fit,
    title: form.title,
    comment: form.comment,
  });

  form.title = '';
  form.comment = '';
  showForm.value = false;
  toast.success('Değerlendirmeniz eklendi');
}
</script>

<template>
  <section class="z-reviews" aria-label="Müşteri değerlendirmeleri">
    <div class="z-reviews__head">
      <div>
        <h2 class="z-heading-section">MÜŞTERİ DEĞERLENDİRMELERİ</h2>
        <RatingStars :rating="props.averageRating" :review-count="reviews.length" />
      </div>

      <AppButton
        v-if="isAuthenticated"
        variant="secondary"
        size="sm"
        @click="showForm = !showForm"
      >
        {{ showForm ? 'FORMU KAPAT' : 'YORUM YAZ' }}
      </AppButton>
      <AppButton
        v-else
        variant="secondary"
        size="sm"
        @click="uiStore.openAuthModal('login')"
      >
        YORUM İÇİN GİRİŞ YAP
      </AppButton>
    </div>

    <form v-if="showForm" class="z-reviews__form" @submit.prevent="submitReview">
      <div class="z-reviews__form-row">
        <FormField label="PUAN" for-id="rev-rating">
          <AppSelect
            id="rev-rating"
            v-model="form.rating"
            :options="[
              { label: '5 Yıldız — Mükemmel', value: '5' },
              { label: '4 Yıldız — Çok İyi', value: '4' },
              { label: '3 Yıldız — Ortalama', value: '3' },
              { label: '2 Yıldız — Geliştirilebilir', value: '2' },
              { label: '1 Yıldız — Zayıf', value: '1' },
            ]"
          />
        </FormField>

        <FormField label="KALIP DEĞERLENDİRMESİ" for-id="rev-fit">
          <AppSelect
            id="rev-fit"
            v-model="form.fit"
            :options="[
              { label: 'Tam Beden', value: 'true_to_size' },
              { label: 'Dar Kalıp', value: 'small' },
              { label: 'Geniş Kalıp', value: 'large' },
            ]"
            @update:model-value="form.fit = $event as 'small' | 'true_to_size' | 'large'"
          />
        </FormField>
      </div>

      <FormField label="BAŞLIK" for-id="rev-title" :error="errors.title" required>
        <AppInput id="rev-title" v-model="form.title" placeholder="Örn. Kumaş dokusu ve kesim" :has-error="Boolean(errors.title)" />
      </FormField>

      <FormField label="YORUMUNUZ" for-id="rev-comment" :error="errors.comment" required>
        <AppTextarea id="rev-comment" v-model="form.comment" placeholder="Ürün hakkındaki deneyiminiz..." :has-error="Boolean(errors.comment)" />
      </FormField>

      <AppButton type="submit" variant="primary">
        DEĞERLENDİRMEYİ GÖNDER
      </AppButton>
    </form>

    <div v-if="reviews.length === 0" class="z-reviews__empty">
      Henüz yorum bulunmuyor. İlk yorumu siz bırakabilirsiniz.
    </div>

    <div v-else>
      <ReviewCard v-for="rev in reviews" :key="rev.id" :review="rev" />
    </div>
  </section>
</template>

<style scoped>
.z-reviews {
  padding-top: 40px;
  border-top: 1px solid var(--color-border);
}

.z-reviews__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
}

.z-reviews__form {
  border: 1px solid var(--color-border);
  background-color: var(--color-surface);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 24px;
}

.z-reviews__form-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
}

@media (min-width: 640px) {
  .z-reviews__form-row {
    grid-template-columns: 1fr 1fr;
  }
}

.z-reviews__empty {
  padding-block: 24px;
  font-size: var(--text-xs);
  color: var(--color-muted);
}
</style>
