<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';

useSeoMeta({
  title: 'Değerlendirmelerim',
});

const authStore = useAuthStore();
const { userReviews } = storeToRefs(authStore);
</script>

<template>
  <section>
    <h2 class="z-heading-section" style="margin-bottom: 20px">DEĞERLENDİRMELERİM</h2>

    <EmptyState
      v-if="userReviews.length === 0"
      title="HENÜZ DEĞERLENDİRMENİZ YOK"
      description="Satın aldığınız ürünler hakkındaki görüşlerinizi ürün sayfalarından paylaşabilirsiniz."
      icon="star"
      action-label="ÜRÜNLERİ KEŞFET"
      action-to="/category/woman-coats"
    />

    <div v-else>
      <div v-for="rev in userReviews" :key="rev.id">
        <NuxtLink :to="`/product/${rev.productId}`" class="z-rev-prod-link">
          {{ rev.productTitle }}
        </NuxtLink>
        <ReviewCard :review="rev" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.z-rev-prod-link {
  display: inline-block;
  margin-top: 14px;
  font-size: var(--text-2xs);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: underline;
}
</style>
