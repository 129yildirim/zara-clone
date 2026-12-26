<script setup lang="ts">
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth';
import { useCatalogStore } from '~/stores/catalog';
import { useUiStore } from '~/stores/ui';

const uiStore = useUiStore();
const catalogStore = useCatalogStore();
const authStore = useAuthStore();

const { mobileMenuOpen } = storeToRefs(uiStore);
const { womanCategories, manCategories, unisexAndKidsCategories } =
  storeToRefs(catalogStore);
const { isAuthenticated } = storeToRefs(authStore);

type MenuTab = 'woman' | 'man' | 'kids' | 'home' | 'srpls' | 'beauty';
const activeTab = ref<MenuTab>('woman');

const menuTabs: Array<{ id: MenuTab; label: string }> = [
  { id: 'woman', label: 'KADIN' },
  { id: 'man', label: 'ERKEK' },
  { id: 'kids', label: 'ÇOCUK' },
  { id: 'home', label: 'ZARÉ HOME' },
  { id: 'srpls', label: 'STUDIO' },
  { id: 'beauty', label: 'BEAUTY' },
];

const curatedLinks: Record<Exclude<MenuTab, 'woman' | 'man' | 'kids'>, Array<{ label: string; to: string }>> = {
  home: [
    { label: 'YENİ SEZON EV', to: '/campaigns' },
    { label: 'SALON', to: '/category/bags-accessories' },
    { label: 'YATAK ODASI', to: '/category/woman-knitwear' },
    { label: 'SOFRA & MUTFAK', to: '/category/shoes' },
    { label: 'BANYO', to: '/category/woman-coats' },
  ],
  srpls: [
    { label: 'STUDIO SEÇKİSİ', to: '/campaigns' },
    { label: 'DIŞ GİYİM', to: '/category/woman-coats' },
    { label: 'İŞÇİLİK & DOKU', to: '/category/man-outerwear' },
    { label: 'AKSESUARLAR', to: '/category/bags-accessories' },
  ],
  beauty: [
    { label: 'GÜZELLİK SEÇKİSİ', to: '/campaigns' },
    { label: 'PARFÜM', to: '/category/bags-accessories' },
    { label: 'MAKYAJ', to: '/category/woman-dresses' },
    { label: 'BAKIM', to: '/category/woman-knitwear' },
  ],
};
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="mobileMenuOpen"
        class="z-drawer-backdrop"
        @click="uiStore.closeMobileMenu()"
      />
    </Transition>

    <Transition name="drawer-left">
      <aside
        v-if="mobileMenuOpen"
        class="z-menu-drawer"
        aria-label="Navigasyon menüsü"
      >
        <div class="z-menu-drawer__head">
          <span class="z-menu-drawer__brand">ZARÉ</span>
          <button
            type="button"
            class="z-menu-drawer__close"
            aria-label="Menüyü kapat"
            @click="uiStore.closeMobileMenu()"
          >
            <AppIcon name="close" :size="20" />
          </button>
        </div>

        <div class="z-menu-drawer__tabs">
          <button
            v-for="tab in menuTabs"
            :key="tab.id"
            type="button"
            :class="{ active: activeTab === tab.id }"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>

        <nav class="z-menu-drawer__body">
          <ul v-if="activeTab === 'woman'" class="z-menu-drawer__links">
            <li v-for="cat in womanCategories" :key="cat.slug">
              <NuxtLink :to="`/category/${cat.slug}`" @click="uiStore.closeMobileMenu()">
                <span>{{ cat.name }}</span>
                <AppIcon name="chevron-right" :size="14" />
              </NuxtLink>
            </li>
          </ul>

          <ul v-else-if="activeTab === 'man'" class="z-menu-drawer__links">
            <li v-for="cat in manCategories" :key="cat.slug">
              <NuxtLink :to="`/category/${cat.slug}`" @click="uiStore.closeMobileMenu()">
                <span>{{ cat.name }}</span>
                <AppIcon name="chevron-right" :size="14" />
              </NuxtLink>
            </li>
          </ul>

          <ul v-else-if="activeTab === 'kids'" class="z-menu-drawer__links">
            <li v-for="cat in unisexAndKidsCategories" :key="cat.slug">
              <NuxtLink :to="`/category/${cat.slug}`" @click="uiStore.closeMobileMenu()">
                <span>{{ cat.name }}</span>
                <AppIcon name="chevron-right" :size="14" />
              </NuxtLink>
            </li>
          </ul>

          <ul v-else class="z-menu-drawer__links">
            <li v-for="link in curatedLinks[activeTab]" :key="link.label">
              <NuxtLink :to="link.to" @click="uiStore.closeMobileMenu()">
                <span>{{ link.label }}</span>
                <AppIcon name="chevron-right" :size="14" />
              </NuxtLink>
            </li>
          </ul>

          <AppDivider />

          <ul class="z-menu-drawer__links z-menu-drawer__links--secondary">
            <li>
              <NuxtLink to="/campaigns" @click="uiStore.closeMobileMenu()">
                <span>KAMPANYALAR & SPECIAL PRICES</span>
                <AppIcon name="tag" :size="14" />
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="isAuthenticated ? '/account' : '/login'"
                @click="uiStore.closeMobileMenu()"
              >
                <span>{{ isAuthenticated ? 'HESABIM' : 'GİRİŞ YAP / ÜYE OL' }}</span>
                <AppIcon name="user" :size="14" />
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/faq" @click="uiStore.closeMobileMenu()">
                <span>YARDIM & SSS</span>
                <AppIcon name="help" :size="14" />
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.z-drawer-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  z-index: var(--z-overlay);
}

.z-menu-drawer {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: min(400px, 100vw);
  background-color: var(--color-bg);
  z-index: var(--z-drawer);
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--color-border);
}

.z-menu-drawer__head {
  height: var(--header-height);
  padding-inline: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
}

.z-menu-drawer__brand {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  letter-spacing: 0.25em;
}

.z-menu-drawer__tabs {
  display: flex;
  gap: 14px;
  padding: 14px 24px;
  border-bottom: 1px solid var(--color-border);
  overflow-x: auto;
}

.z-menu-drawer__tabs button {
  font-size: var(--text-2xs);
  letter-spacing: 0.14em;
  color: var(--color-muted);
  white-space: nowrap;
  padding-bottom: 4px;
  border-bottom: 1.5px solid transparent;
}

.z-menu-drawer__tabs button.active {
  color: var(--color-ink);
  border-bottom-color: var(--color-ink);
  font-weight: 600;
}

.z-menu-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
}

.z-menu-drawer__links {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.z-menu-drawer__links a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: var(--text-xs);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding-block: 4px;
}

.z-menu-drawer__links--secondary a {
  color: var(--color-ink-secondary);
}
</style>
