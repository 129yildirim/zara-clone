<script setup lang="ts">
export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface Props {
  items: BreadcrumbItem[];
}

const props = defineProps<Props>();
</script>

<template>
  <nav aria-label="Sayfa konumu" class="z-breadcrumb">
    <ol class="z-breadcrumb__list">
      <li class="z-breadcrumb__item">
        <NuxtLink to="/" class="z-breadcrumb__link">
          ANA SAYFA
        </NuxtLink>
      </li>
      <li v-for="(item, index) in props.items" :key="`${item.label}-${index}`" class="z-breadcrumb__item">
        <AppIcon name="chevron-right" :size="12" class="z-breadcrumb__sep" />
        <NuxtLink v-if="item.to && index < props.items.length - 1" :to="item.to" class="z-breadcrumb__link">
          {{ item.label }}
        </NuxtLink>
        <span v-else class="z-breadcrumb__current" aria-current="page">
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.z-breadcrumb {
  padding-block: 14px;
}

.z-breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: var(--text-2xs);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.z-breadcrumb__item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.z-breadcrumb__link {
  color: var(--color-muted);
  transition: color var(--transition-fast);
}

.z-breadcrumb__link:hover {
  color: var(--color-ink);
}

.z-breadcrumb__sep {
  color: var(--color-muted);
}

.z-breadcrumb__current {
  color: var(--color-ink);
  font-weight: 500;
}
</style>
