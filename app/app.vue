<script setup lang="ts">
import { onMounted } from 'vue';
import { useAuthStore } from '~/stores/auth';
import { useCatalogStore } from '~/stores/catalog';

const authStore = useAuthStore();
const catalogStore = useCatalogStore();

onMounted(() => {
  void authStore.initAuth();
  if (!catalogStore.loaded) {
    void catalogStore.fetchNavigationData();
  }
});
</script>

<template>
  <NuxtLayout>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </NuxtLayout>
</template>
