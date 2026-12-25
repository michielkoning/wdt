<script lang="ts" setup>
import { ClickableWrapper } from '@m11g/library'

const props = defineProps<ShowListItem>()

const imageViewTransitioName = computed(() => {
  if (props.image) {
    return `image-${props.id}`
  }
  return 'none'
})

const directorNames = computed(() => {
  return props.directors.map(item => item.title)
})

const authorNames = computed(() => {
  return props.authors.map(item => item.title)
})

const premiereDate = computed(() => {
  if (!props.dates.length) {
    return undefined
  }
  return props.dates[0]
})
</script>

<template>
  <clickable-wrapper
    :to="$localePath({
      name: 'show',
      params: {
        slug: slug,
      },
    })"
    class="item"
  >
    <image-card
      class="image-wrapper"
      :image="image"
      sizes="(min-width: 955px) min(265px, calc(25vw - 25px)), (min-width: 720px) calc(33vw - 25px), (min-width: 430px) calc(50vw - 25px), calc(100vw - 35px)"
    />
    <div>
      <h3>
        <nuxt-link-locale
          :to="{
            name: 'show',
            params: {
              slug: slug,
            },
          }"
        >
          {{ title }}
        </nuxt-link-locale>
      </h3>

      <dl v-if="directorNames.length || authorNames.length || premiereDate">
        <template v-if="directorNames.length">
          <dt>{{ $t('directors', directorNames.length) }}</dt>
          <dd>{{ directorNames.join(', ') }}</dd>
        </template>

        <template v-if="authorNames.length">
          <dt>{{ $t('authors', authorNames.length) }}</dt>
          <dd>{{ authorNames.join(', ') }}</dd>
        </template>

        <template v-if="premiereDate">
          <dt>{{ $t('premiere') }}</dt>
          <dd>
            <nuxt-time
              class="date"
              :datetime="new Date(premiereDate)"
              year="numeric"
              month="long"
              day="numeric"
            />
          </dd>
        </template>
      </dl>
      <template v-if="acts.length">
        <h4>{{ $t('acts') }}</h4>
        <ul>
          <li
            v-for="act in acts"
            :key="act"
          >
            {{ act }}
          </li>
        </ul>
      </template>
    </div>
  </clickable-wrapper>
</template>

<style lang="css" scoped>
a {
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-bold);
  text-decoration: none;
}

.item {
  display: grid;
  grid-template-columns: 12em auto;
  gap: var(--spacing-4);
  padding-block: var(--spacing-4);
  border-block-end: 1px solid var(--color-fg);

  &:nth-child(odd):last-child {
    border-block-end: 2px solid var(--color-subtle);
  }

  &:hover,
  &:focus-within {
    a {
      text-decoration: underline;
    }
  }
}

dl {
  display: grid;
  grid-template-columns: 6em auto;
}

dd {
  margin: 0;
}

.image-wrapper {
  aspect-ratio: 3 / 4;
  view-transition-name: v-bind(imageViewTransitioName);
  view-transition-class: image;

  &:deep(picture) {
    block-size: 100%;
  }

  &:deep(img) {
    block-size: 100%;
    object-fit: cover;
  }
}

ul {
  list-style: none outside;
}
</style>
