<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useFavoritesStore } from '~/stores/favorites';

useSeoMeta({
  title: 'Favorilerim | Hesabım',
});

const favoritesStore = useFavoritesStore();
const { products, loading } = storeToRefs(favoritesStore);

onMounted(() => {
  favoritesStore.hydrateFromStorage();
  void favoritesStore.fetchFavoriteProducts();
});
</script>

<template>
  <section>
    <h2 class="z-heading-section" style="margin-bottom: 20px">FAVORİLERİM</h2>
    <ProductGrid
      :products="products"
      :loading="loading"
      :columns="3"
      empty-title="FAVORİ ÜRÜNÜNÜZ YOK"
      empty-description="Beğendiğiniz ürünleri favorilere ekleyerek buradan takip edebilirsiniz."
      @reset-filters="navigateTo('/category/woman-coats')"
    />
  </section>
</template>
