<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: ['auth'],
});

useSeoMeta({
  title: 'Hesabım',
  description: 'ZARÉ hesabınız, siparişleriniz, adresleriniz ve favorileriniz.',
});

const { logout } = useAuth();

const navItems = [
  { label: 'PROFİLİM', to: '/account', icon: 'user' as const },
  { label: 'SİPARİŞLERİM', to: '/account/orders', icon: 'package' as const },
  { label: 'ADRESLERİM', to: '/account/addresses', icon: 'map-pin' as const },
  { label: 'FAVORİLERİM', to: '/account/favorites', icon: 'heart' as const },
  { label: 'DEĞERLENDİRMELERİM', to: '/account/reviews', icon: 'star' as const },
];

async function handleLogout(): Promise<void> {
  await logout();
  await navigateTo('/');
}
</script>

<template>
  <div class="z-account-shell">
    <aside class="z-account-shell__nav" aria-label="Hesap menüsü">
      <h1 class="z-heading-section z-account-shell__title">HESABIM</h1>
      <nav class="z-account-shell__links">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="z-account-shell__link"
        >
          <AppIcon :name="item.icon" :size="15" />
          <span>{{ item.label }}</span>
        </NuxtLink>
        <button type="button" class="z-account-shell__link z-account-shell__logout" @click="handleLogout">
          <AppIcon name="logout" :size="15" />
          <span>ÇIKIŞ YAP</span>
        </button>
      </nav>
    </aside>

    <div class="z-account-shell__content">
      <NuxtPage />
    </div>
  </div>
</template>

<style scoped>
.z-account-shell {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  padding-bottom: 64px;
}

@media (min-width: 900px) {
  .z-account-shell {
    grid-template-columns: 240px 1fr;
    gap: 48px;
  }
}

.z-account-shell__title {
  margin-bottom: 18px;
}

.z-account-shell__links {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--color-border);
}

.z-account-shell__link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px 4px;
  font-size: var(--text-xs);
  letter-spacing: 0.12em;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
}

.z-account-shell__link.router-link-exact-active {
  font-weight: 600;
}

.z-account-shell__logout {
  color: var(--color-danger);
}

.z-account-shell__content {
  min-width: 0;
}
</style>
