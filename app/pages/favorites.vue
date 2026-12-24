<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useFavoritesStore } from '~/stores/favorites';

useSeoMeta({
  title: 'Favorilerim',
  description: 'ZARÉ favori ürün listeniz.',
});

const favoritesStore = useFavoritesStore();
const { products, loading } = storeToRefs(favoritesStore);

onMounted(() => {
  favoritesStore.hydrateFromStorage();
  void favoritesStore.fetchFavoriteProducts();
});
</script>

<template>
  <div class="z-container z-fav-page">
    <AppBreadcrumb :items="[{ label: 'FAVORİLERİM' }]" />
    <header class="z-fav-page__head">
      <p class="z-eyebrow">İSTEK LİSTESİ</p>
      <h1 class="z-heading-display z-fav-page__title">FAVORİLERİM</h1>
    </header>

    <ProductGrid
      :products="products"
      :loading="loading"
      empty-title="FAVORİ LİSTENİZ BOŞ"
      empty-description="Beğendiğiniz ürünleri kalp ikonuna tıklayarak favorilerinize ekleyebilirsiniz."
      @reset-filters="navigateTo('/category/woman-coats')"
    />
  </div>
</template>

<style scoped>
.z-fav-page {
  padding-bottom: 64px;
}

.z-fav-page__head {
  padding-bottom: 20px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 28px;
}

.z-fav-page__title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  margin-top: 6px;
}
</style>
