<script setup lang="ts">
import { storeToRefs } from 'pinia';
import type { Brand, ProductFilterParams, ProductSortOption } from '~/types';
import { useUiStore } from '~/stores/ui';

interface Props {
  filters: ProductFilterParams;
  brands?: Brand[];
}

const props = withDefaults(defineProps<Props>(), {
  brands: () => [],
});

const emit = defineEmits<{
  update: [patch: Partial<ProductFilterParams>];
  reset: [];
}>();

const uiStore = useUiStore();
const { mobileFilterOpen } = storeToRefs(uiStore);

const availableSizes = ['XS', 'S', 'M', 'L', 'XL', '37', '38', '39', '40', '41', '42'];
const availableColors = [
  { label: 'Siyah', value: 'Siyah', hex: '#141414' },
  { label: 'Ekru', value: 'Ekru', hex: '#e4dfd3' },
  { label: 'Espresso', value: 'Espresso', hex: '#473328' },
  { label: 'Antrasit', value: 'Antrasit', hex: '#4c5866' },
  { label: 'Deve Tüyü', value: 'Deve Tüyü', hex: '#b69066' },
];

const sortOptions: { label: string; value: ProductSortOption }[] = [
  { label: 'Öne Çıkanlar', value: 'featured' },
  { label: 'En Yeniler', value: 'newest' },
  { label: 'Fiyat: Artan', value: 'price_asc' },
  { label: 'Fiyat: Azalan', value: 'price_desc' },
  { label: 'En Yüksek Puan', value: 'rating' },
];

function toggleSize(size: string): void {
  emit('update', { size: props.filters.size === size ? undefined : size, page: 1 });
}

function toggleColor(color: string): void {
  emit('update', { color: props.filters.color === color ? undefined : color, page: 1 });
}
</script>

<template>
  <aside class="z-filter-desktop" aria-label="Ürün filtreleri">
    <div class="z-filter-head">
      <span>FİLTRELER</span>
      <button type="button" class="z-filter-clear" @click="emit('reset')">
        TEMİZLE
      </button>
    </div>

    <FilterGroup title="SIRALAMA">
      <AppSelect
        :model-value="props.filters.sort ?? 'featured'"
        :options="sortOptions"
        @update:model-value="emit('update', { sort: $event as ProductSortOption, page: 1 })"
      />
    </FilterGroup>

    <FilterGroup title="BEDEN">
      <div class="z-filter-tags">
        <AppTag
          v-for="size in availableSizes"
          :key="size"
          :active="props.filters.size === size"
          @click="toggleSize(size)"
        >
          {{ size }}
        </AppTag>
      </div>
    </FilterGroup>

    <FilterGroup title="RENK">
      <div class="z-filter-colors">
        <button
          v-for="col in availableColors"
          :key="col.value"
          type="button"
          class="z-filter-color-btn"
          :class="{ active: props.filters.color === col.value }"
          @click="toggleColor(col.value)"
        >
          <span class="z-filter-color-dot" :style="{ backgroundColor: col.hex }" />
          <span>{{ col.label }}</span>
        </button>
      </div>
    </FilterGroup>

    <FilterGroup v-if="props.brands.length > 0" title="KOLEKSİYON / MARKA">
      <AppSelect
        :model-value="props.filters.brand ?? ''"
        :options="[
          { label: 'Tüm Koleksiyonlar', value: '' },
          ...props.brands.map((b) => ({ label: b.name, value: b.slug })),
        ]"
        @update:model-value="emit('update', { brand: $event || undefined, page: 1 })"
      />
    </FilterGroup>

    <FilterGroup title="ÖZEL SEÇKİLER">
      <AppCheckbox
        :model-value="Boolean(props.filters.isNew)"
        label="Yalnızca Yeni Sezon"
        @update:model-value="emit('update', { isNew: $event || undefined, page: 1 })"
      />
      <AppCheckbox
        :model-value="Boolean(props.filters.onSale)"
        label="İndirimli Ürünler"
        @update:model-value="emit('update', { onSale: $event || undefined, page: 1 })"
      />
    </FilterGroup>
  </aside>

  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="mobileFilterOpen"
        class="z-filter-backdrop"
        @click="uiStore.closeMobileFilter()"
      />
    </Transition>
    <Transition name="drawer-right">
      <aside v-if="mobileFilterOpen" class="z-filter-drawer" aria-label="Mobil filtreler">
        <div class="z-filter-drawer__head">
          <span>FİLTRELE & SIRALA</span>
          <button type="button" aria-label="Kapat" @click="uiStore.closeMobileFilter()">
            <AppIcon name="close" :size="20" />
          </button>
        </div>
        <div class="z-filter-drawer__body">
          <FilterGroup title="SIRALAMA">
            <AppSelect
              :model-value="props.filters.sort ?? 'featured'"
              :options="sortOptions"
              @update:model-value="emit('update', { sort: $event as ProductSortOption, page: 1 })"
            />
          </FilterGroup>
          <FilterGroup title="BEDEN">
            <div class="z-filter-tags">
              <AppTag
                v-for="size in availableSizes"
                :key="size"
                :active="props.filters.size === size"
                @click="toggleSize(size)"
              >
                {{ size }}
              </AppTag>
            </div>
          </FilterGroup>
          <FilterGroup title="RENK">
            <div class="z-filter-colors">
              <button
                v-for="col in availableColors"
                :key="col.value"
                type="button"
                class="z-filter-color-btn"
                :class="{ active: props.filters.color === col.value }"
                @click="toggleColor(col.value)"
              >
                <span class="z-filter-color-dot" :style="{ backgroundColor: col.hex }" />
                <span>{{ col.label }}</span>
              </button>
            </div>
          </FilterGroup>
          <FilterGroup title="ÖZEL SEÇKİLER">
            <AppCheckbox
              :model-value="Boolean(props.filters.isNew)"
              label="Yalnızca Yeni Sezon"
              @update:model-value="emit('update', { isNew: $event || undefined, page: 1 })"
            />
            <AppCheckbox
              :model-value="Boolean(props.filters.onSale)"
              label="İndirimli Ürünler"
              @update:model-value="emit('update', { onSale: $event || undefined, page: 1 })"
            />
          </FilterGroup>
        </div>
        <div class="z-filter-drawer__foot">
          <AppButton variant="secondary" block @click="emit('reset'); uiStore.closeMobileFilter()">
            TEMİZLE
          </AppButton>
          <AppButton variant="primary" block @click="uiStore.closeMobileFilter()">
            SONUÇLARI GÖSTER
          </AppButton>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.z-filter-desktop {
  display: none;
}

@media (min-width: 1024px) {
  .z-filter-desktop {
    display: block;
    width: 240px;
    flex-shrink: 0;
  }
}

.z-filter-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-ink);
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.14em;
}

.z-filter-clear {
  font-size: var(--text-2xs);
  color: var(--color-muted);
  text-decoration: underline;
}

.z-filter-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.z-filter-colors {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.z-filter-color-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: var(--text-xs);
  padding: 4px 6px;
  border: 1px solid transparent;
  text-align: left;
}

.z-filter-color-btn.active {
  border-color: var(--color-ink);
  font-weight: 500;
}

.z-filter-color-dot {
  width: 14px;
  height: 14px;
  border: 1px solid rgba(0, 0, 0, 0.2);
}

.z-filter-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  z-index: var(--z-overlay);
}

.z-filter-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(360px, 100vw);
  background-color: var(--color-bg);
  z-index: var(--z-drawer);
  display: flex;
  flex-direction: column;
}

.z-filter-drawer__head {
  height: var(--header-height);
  padding-inline: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
  font-size: var(--text-xs);
  letter-spacing: 0.14em;
  font-weight: 600;
}

.z-filter-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px;
}

.z-filter-drawer__foot {
  padding: 16px 20px;
  border-top: 1px solid var(--color-border);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
</style>
