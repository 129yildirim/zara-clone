<script setup lang="ts">
import type { Review } from '~/types';
import { formatDate } from '~/utils/formatters';

interface Props {
  review: Review;
}

const props = defineProps<Props>();

const fitLabels: Record<Review['fit'], string> = {
  small: 'Kalıp: Dar',
  true_to_size: 'Kalıp: Tam Beden',
  large: 'Kalıp: Geniş',
};
</script>

<template>
  <article class="z-review-card">
    <div class="z-review-card__head">
      <div class="z-review-card__author-row">
        <strong class="z-review-card__author">{{ props.review.authorName }}</strong>
        <AppBadge v-if="props.review.verifiedPurchase" variant="outline">
          DOĞRULANMIŞ ALIŞVERİŞ
        </AppBadge>
      </div>
      <span class="z-review-card__date">{{ formatDate(props.review.createdAt) }}</span>
    </div>

    <div class="z-review-card__meta">
      <AppRating :value="props.review.rating" />
      <span class="z-review-card__fit">{{ fitLabels[props.review.fit] }}</span>
    </div>

    <h4 class="z-review-card__title">{{ props.review.title }}</h4>
    <p class="z-review-card__comment">{{ props.review.comment }}</p>
  </article>
</template>

<style scoped>
.z-review-card {
  padding: 18px 0;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.z-review-card__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.z-review-card__author-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.z-review-card__author {
  font-size: var(--text-xs);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.z-review-card__date {
  font-size: var(--text-xs);
  color: var(--color-muted);
}

.z-review-card__meta {
  display: flex;
  align-items: center;
  gap: 14px;
}

.z-review-card__fit {
  font-size: var(--text-xs);
  color: var(--color-muted);
}

.z-review-card__title {
  font-size: var(--text-sm);
  font-weight: 500;
}

.z-review-card__comment {
  font-size: var(--text-sm);
  color: var(--color-ink-secondary);
}
</style>
