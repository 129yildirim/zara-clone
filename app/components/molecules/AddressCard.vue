<script setup lang="ts">
import type { Address } from '~/types';

interface Props {
  address: Address;
  selectable?: boolean;
  selected?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  selectable: false,
  selected: false,
});

const emit = defineEmits<{
  select: [addressId: string];
  edit: [address: Address];
  delete: [addressId: string];
}>();
</script>

<template>
  <article
    class="z-address-card"
    :class="{
      'z-address-card--selectable': props.selectable,
      'z-address-card--selected': props.selected,
    }"
    @click="props.selectable ? emit('select', props.address.id) : undefined"
  >
    <div class="z-address-card__top">
      <div class="z-address-card__title-wrap">
        <h3 class="z-address-card__title">{{ props.address.title }}</h3>
        <AppBadge v-if="props.address.isDefault" variant="dark">VARSAYILAN</AppBadge>
      </div>

      <div class="z-address-card__actions">
        <button
          type="button"
          class="z-address-card__icon-btn"
          aria-label="Adresi düzenle"
          @click.stop="emit('edit', props.address)"
        >
          <AppIcon name="edit" :size="14" />
        </button>
        <button
          type="button"
          class="z-address-card__icon-btn"
          aria-label="Adresi sil"
          @click.stop="emit('delete', props.address.id)"
        >
          <AppIcon name="trash" :size="14" />
        </button>
      </div>
    </div>

    <p class="z-address-card__name">{{ props.address.fullName }}</p>
    <p class="z-address-card__line">{{ props.address.addressLine }}</p>
    <p class="z-address-card__city">
      {{ props.address.district }} / {{ props.address.city }} · {{ props.address.postalCode }}
    </p>
    <p class="z-address-card__phone">{{ props.address.phone }}</p>
  </article>
</template>

<style scoped>
.z-address-card {
  border: 1px solid var(--color-border);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: border-color var(--transition-fast);
}

.z-address-card--selectable {
  cursor: pointer;
}

.z-address-card--selectable:hover,
.z-address-card--selected {
  border-color: var(--color-ink);
}

.z-address-card--selected {
  background-color: var(--color-surface);
}

.z-address-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.z-address-card__title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.z-address-card__title {
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.z-address-card__actions {
  display: flex;
  gap: 8px;
}

.z-address-card__icon-btn {
  padding: 4px;
  color: var(--color-muted);
}

.z-address-card__icon-btn:hover {
  color: var(--color-ink);
}

.z-address-card__name {
  font-size: var(--text-sm);
  font-weight: 500;
}

.z-address-card__line,
.z-address-card__city,
.z-address-card__phone {
  font-size: var(--text-xs);
  color: var(--color-ink-secondary);
}
</style>
