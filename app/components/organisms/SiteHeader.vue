<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';
import { useCartStore } from '~/stores/cart';
import { useFavoritesStore } from '~/stores/favorites';
import { useUiStore } from '~/stores/ui';

const uiStore = useUiStore();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();
const authStore = useAuthStore();

const { itemCount } = storeToRefs(cartStore);
const { count: favCount } = storeToRefs(favoritesStore);
const { isAuthenticated, user } = storeToRefs(authStore);

const primaryLinks = [
  { label: 'KADIN', to: '/category/woman-coats' },
  { label: 'ERKEK', to: '/category/man-outerwear' },
  { label: 'ÇOCUK', to: '/category/kids-editorial' },
  { label: 'AYAKKABI & ÇANTA', to: '/category/shoes' },
  { label: 'KOLEKSİYONLAR', to: '/brands' },
  { label: 'KAMPANYALAR', to: '/campaigns' },
];
</script>

<template>
  <header class="z-header">
    <div class="z-header__inner z-container">
      <div class="z-header__left">
        <button
          type="button"
          class="z-header__icon-btn"
          aria-label="Menüyü aç"
          @click="uiStore.openMobileMenu()"
        >
          <AppIcon name="menu" :size="20" />
        </button>

        <NuxtLink to="/" class="z-header__logo" aria-label="ZARÉ Ana Sayfa">
          ZARÉ
        </NuxtLink>

        <nav class="z-header__nav" aria-label="Ana kategoriler">
          <NuxtLink
            v-for="link in primaryLinks"
            :key="link.to"
            :to="link.to"
            class="z-header__nav-link"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </div>

      <div class="z-header__right">
        <button
          type="button"
          class="z-header__search-trigger"
          aria-label="Arama aç"
          @click="uiStore.openSearchOverlay()"
        >
          <AppIcon name="search" :size="15" />
          <span class="z-header__search-label">ARA</span>
        </button>

        <button
          v-if="!isAuthenticated"
          type="button"
          class="z-header__text-btn"
          @click="uiStore.openAuthModal('login')"
        >
          GİRİŞ YAP
        </button>
        <NuxtLink v-else to="/account" class="z-header__text-btn">
          {{ user?.displayName?.split(' ')[0] ?? 'HESABIM' }}
        </NuxtLink>

        <NuxtLink to="/favorites" class="z-header__icon-btn z-header__badge-wrap" aria-label="Favoriler">
          <AppIcon name="heart" :size="18" />
          <ClientOnly>
            <span v-if="favCount > 0" class="z-header__count">{{ favCount }}</span>
          </ClientOnly>
        </NuxtLink>

        <button
          type="button"
          class="z-header__icon-btn z-header__badge-wrap"
          aria-label="Alışveriş sepeti"
          @click="uiStore.openMiniCart()"
        >
          <AppIcon name="bag" :size="18" />
          <ClientOnly>
            <span v-if="itemCount > 0" class="z-header__count">{{ itemCount }}</span>
          </ClientOnly>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.z-header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  height: var(--header-height);
  background-color: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-border);
}

.z-header__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.z-header__left {
  display: flex;
  align-items: center;
  gap: 18px;
}

.z-header__logo {
  font-family: var(--font-serif);
  font-size: 1.75rem;
  letter-spacing: 0.28em;
  line-height: 1;
  font-weight: 400;
}

.z-header__nav {
  display: none;
  align-items: center;
  gap: 18px;
  margin-left: 14px;
}

@media (min-width: 1024px) {
  .z-header__nav {
    display: flex;
  }
}

.z-header__nav-link {
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  white-space: nowrap;
  padding-block: 4px;
  border-bottom: 1px solid transparent;
  transition: border-color var(--transition-fast);
}

.z-header__nav-link:hover,
.z-header__nav-link.router-link-active {
  border-bottom-color: var(--color-ink);
}

.z-header__right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.z-header__search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--color-ink);
  font-size: var(--text-2xs);
  letter-spacing: 0.16em;
}

.z-header__search-label {
  display: none;
}

@media (min-width: 768px) {
  .z-header__search-label {
    display: inline;
  }
  .z-header__search-trigger {
    min-width: 120px;
  }
}

.z-header__text-btn {
  display: none;
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

@media (min-width: 768px) {
  .z-header__text-btn {
    display: inline-block;
  }
}

.z-header__icon-btn {
  position: relative;
  padding: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.z-header__count {
  position: absolute;
  top: 0;
  right: 0;
  min-width: 15px;
  height: 15px;
  padding-inline: 3px;
  background-color: var(--color-ink);
  color: var(--color-bg);
  font-size: 9px;
  line-height: 15px;
  text-align: center;
}
</style>
