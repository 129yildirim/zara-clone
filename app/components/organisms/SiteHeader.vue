<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';
import { useCartStore } from '~/stores/cart';
import { useFavoritesStore } from '~/stores/favorites';
import { useUiStore } from '~/stores/ui';

interface Props {
  landing?: boolean;
}

const props = withDefaults(defineProps<Props>(), { landing: false });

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
  <header class="z-header" :class="{ 'z-header--landing': props.landing }">
    <div class="z-header__inner z-container">
      <template v-if="props.landing">
        <button
          type="button"
          class="z-header__icon-btn z-header__landing-menu"
          aria-label="Menüyü aç"
          @click="uiStore.openMobileMenu()"
        >
          <span class="z-header__menu-lines" aria-hidden="true"><i /><i /></span>
        </button>

        <button
          type="button"
          class="z-header__search-trigger z-header__landing-search"
          aria-label="Arama aç"
          @click="uiStore.openSearchOverlay()"
        >
          <span>ARA</span>
        </button>

        <aside class="z-header__landing-rail" aria-label="Hızlı bağlantılar">
          <button type="button" @click="uiStore.openMiniCart()">
            SEPET <span>|</span> {{ itemCount }}
          </button>
          <button v-if="!isAuthenticated" type="button" @click="uiStore.openAuthModal('login')">
            GİRİŞ YAP
          </button>
          <NuxtLink v-else to="/account">HESABIM</NuxtLink>
          <NuxtLink to="/faq">YARDIM</NuxtLink>
        </aside>
      </template>

      <template v-else>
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
      </template>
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

.z-header--landing {
  position: absolute;
  inset: 0 0 auto;
  height: auto;
  background: transparent;
  border: 0;
  backdrop-filter: none;
  color: #111111;
}

.z-header--landing .z-header__inner {
  max-width: none;
  min-height: 92px;
  padding: 24px clamp(20px, 2vw, 28px);
  align-items: flex-start;
}

.z-header__landing-menu {
  padding: 0;
  width: 64px;
  height: 32px;
  justify-content: flex-start;
}

.z-header__menu-lines {
  width: 64px;
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.z-header__menu-lines i {
  display: block;
  width: 64px;
  height: 1px;
  background: currentColor;
}

.z-header__landing-search {
  position: absolute;
  top: 24px;
  right: clamp(22px, 3.1vw, 44px);
  width: 136px;
  justify-content: flex-end;
  padding: 8px 0 9px;
  border-bottom-color: currentColor;
  font-size: 12px;
  letter-spacing: .12em;
}

.z-header__landing-rail {
  position: absolute;
  top: clamp(150px, 27vh, 230px);
  right: clamp(18px, 3vw, 52px);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;
  font-size: var(--text-xs);
  letter-spacing: 0.12em;
}

.z-header__landing-rail button,
.z-header__landing-rail a {
  border-bottom: 1px solid transparent;
  padding-bottom: 3px;
}

.z-header__landing-rail button:hover,
.z-header__landing-rail a:hover {
  border-bottom-color: currentColor;
}

.z-header__landing-rail span {
  margin-inline: 4px;
}

.z-header__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

@media (max-width: 640px) {
  .z-header--landing .z-header__inner {
    min-height: 76px;
    padding: 18px 20px;
  }

  .z-header__landing-search {
    top: 17px;
    right: 20px;
    width: 78px;
  }

  .z-header__landing-menu,
  .z-header__menu-lines,
  .z-header__menu-lines i {
    width: 46px;
  }

  .z-header__menu-lines { gap: 9px; }

  .z-header__landing-rail {
    top: 96px;
    right: 20px;
    gap: 10px;
    font-size: 9px;
  }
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
