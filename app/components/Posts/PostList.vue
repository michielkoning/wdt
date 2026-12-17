<script lang="ts" setup>
import {
  AppPagination,
  CenterWrapper,
} from '@m11g/library'

const props = withDefaults(defineProps<{
  variant?: 'all' | 'latest'
  excludeId?: number
}>(), {
  variant: 'all',
  excludeId: undefined,
})

const imageSizes = computed(() => {
  if (props.variant === 'latest') {
    return '(min-width: 935px) min(360px, calc(33vw - 25px)), (min-width: 630px) calc(50vw - 25px), calc(100vw - 35px)'
  }
  return '(min-width: 615px) 250px, calc(100vw - 35px)'
})

const route = useRoute()
const page = computed(() => route.query.page)

const { data } = await useFetch('/api/posts', {
  query: {
    pageSize: props.variant === 'all' ? 6 : 3,
    page,
    excludeId: props.excludeId,
  },
})

const title = computed(() => {
  if (props.excludeId) {
    return 'Overig nieuws'
  }
  else if (props.variant === 'latest') {
    return 'Nieuws'
  }
  else {
    return 'Nieuws'
  }
})
</script>

<template>
  <section
    v-if="data"
    :aria-label="title"
  >
    <block-wrapper>
      <center-wrapper>
        <h1>
          {{ title }}
        </h1>
        <ul
          v-if="data.items.length"
          :class="variant === 'latest' ? 'highlights' : undefined"
        >
          <post-list-item
            v-for="post in data.items"
            :key="post.id"
            v-bind="post"
            :image-sizes="imageSizes"
          />
        </ul>
        <app-pagination
          v-if="variant==='all'"
          :total-pages="data.totalPages"
        />
      </center-wrapper>
    </block-wrapper>
  </section>
</template>

<style lang="css" scoped>
section {
  color: var(--color-secondary-fg);
  background: var(--color-secondary-solid);
}

ul {
  @mixin list-reset;

  display: grid;
  gap: var(--gutter);
  padding-inline-start: 0;
  margin-block-end: var(--spacing-4);
  list-style: none outside;

  &.highlights {
    grid-template-columns: repeat(auto-fill, minmax(16em, 1fr));
  }
}
</style>
