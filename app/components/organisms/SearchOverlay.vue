<script setup lang="ts">
import { ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import type { SearchSuggestion } from '~/types';
import { useUiStore } from '~/stores/ui';

const uiStore = useUiStore();
const { searchOverlayOpen } = storeToRefs(uiStore);
const { fetchSuggestions } = useProducts();

const query = ref('');
const debouncedQuery = useDebounce(query, 240);
const suggestions = ref<SearchSuggestion[]>([]);
const loading = ref(false);

const trendingTags = ['Yün Kaban', 'Saten Elbise', 'Oversize Blazer', 'Keten Gömlek', 'Chelsea Bot'];

watch(debouncedQuery, async (val) => {
  if (!val.trim()) {
    suggestions.value = [];
    return;
  }
  loading.value = true;
  try {
    suggestions.value = await fetchSuggestions(val);
  } catch {
    suggestions.value = [];
  } finally {
    loading.value = false;
  }
});

function goSearch(term: string): void {
  const q = term.trim();
  uiStore.closeSearchOverlay();
  navigateTo({ path: '/search', query: q ? { q } : undefined });
}

function goSuggestion(item: SearchSuggestion): void {
  uiStore.closeSearchOverlay();
  if (item.type === 'category') {
    navigateTo(`/category/${item.slug}`);
  } else if (item.type === 'brand') {
    navigateTo(`/brands/${item.slug}`);
  } else {
    navigateTo(`/product/${item.slug}`);
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="searchOverlayOpen"
        class="z-search-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Katalog araması"
      >
        <div class="z-search-overlay__inner z-container">
          <div class="z-search-overlay__top">
            <span class="z-eyebrow">KATALOGDA ARA</span>
            <button
              type="button"
              aria-label="Aramayı kapat"
              @click="uiStore.closeSearchOverlay()"
            >
              <AppIcon name="close" :size="22" />
            </button>
          </div>

          <SearchBar v-model="query" @submit="goSearch" @clear="suggestions = []" />

          <div class="z-search-overlay__trending">
            <p class="z-eyebrow">POPÜLER ARAMALAR</p>
            <div class="z-search-overlay__tags">
              <AppTag v-for="tag in trendingTags" :key="tag" @click="goSearch(tag)">
                {{ tag }}
              </AppTag>
            </div>
          </div>

          <div v-if="loading" class="z-search-overlay__loading">
            <AppSpinner size="sm" />
            <span>Öneriler yükleniyor...</span>
          </div>

          <ul v-else-if="suggestions.length > 0" class="z-search-overlay__list">
            <li v-for="item in suggestions" :key="`${item.type}-${item.id}`">
              <button
                type="button"
                class="z-search-overlay__item"
                @click="goSuggestion(item)"
              >
                <div class="z-search-overlay__item-left">
                  <img
                    v-if="item.image"
                    :src="item.image"
                    :alt="item.label"
                    class="z-search-overlay__thumb"
                  >
                  <div>
                    <p class="z-search-overlay__item-label">{{ item.label }}</p>
                    <span class="z-search-overlay__item-type">
                      {{ item.type === 'category' ? 'KATEGORİ' : item.type === 'brand' ? 'KOLEKSİYON' : 'ÜRÜN' }}
                    </span>
                  </div>
                </div>
                <AppPrice v-if="item.price" :amount="item.price" size="sm" />
                <AppIcon v-else name="arrow-right" :size="14" />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.z-search-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  background-color: rgba(255, 255, 255, 0.98);
  overflow-y: auto;
  padding-block: 32px;
}

.z-search-overlay__inner {
  max-width: 860px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.z-search-overlay__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.z-search-overlay__trending {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.z-search-overlay__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.z-search-overlay__loading {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: var(--text-xs);
  color: var(--color-muted);
}

.z-search-overlay__list {
  border-top: 1px solid var(--color-border);
}

.z-search-overlay__item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 12px;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
}

.z-search-overlay__item:hover {
  background-color: var(--color-surface);
  padding-inline: 8px;
}

.z-search-overlay__item-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.z-search-overlay__thumb {
  width: 44px;
  height: 56px;
  object-fit: cover;
  background-color: var(--color-surface);
}

.z-search-overlay__item-label {
  font-size: var(--text-sm);
  font-weight: 500;
}

.z-search-overlay__item-type {
  font-size: var(--text-2xs);
  color: var(--color-muted);
  letter-spacing: 0.12em;
}
</style>
