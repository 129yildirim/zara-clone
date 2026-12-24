<script setup lang="ts">
interface Props {
  rating: number;
  reviewCount?: number;
  showCount?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  reviewCount: 0,
  showCount: true,
});
</script>

<template>
  <div class="z-rating-stars">
    <div class="z-rating-stars__icons" :aria-label="`${props.rating} yıldız`">
      <AppIcon
        v-for="i in 5"
        :key="i"
        name="star"
        :size="13"
        :filled="i <= Math.round(props.rating)"
      />
    </div>
    <AppRating :value="props.rating" />
    <span v-if="props.showCount" class="z-rating-stars__count">
      ({{ props.reviewCount }} değerlendirme)
    </span>
  </div>
</template>

<style scoped>
.z-rating-stars {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.z-rating-stars__icons {
  display: inline-flex;
  gap: 2px;
}

.z-rating-stars__count {
  font-size: var(--text-xs);
  color: var(--color-muted);
}
</style>
