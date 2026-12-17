<script lang="ts" setup>
import { ClickableWrapper } from '@m11g/library'

const props = defineProps<ShowListItem>()

const imageViewTransitioName = computed(() => {
  if (props.image) {
    return `image-${props.image.id}`
  }
  return 'none'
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
  >
    <image-card
      class="image-wrapper"
      :image="image"
      sizes="(min-width: 955px) min(265px, calc(25vw - 25px)), (min-width: 720px) calc(33vw - 25px), (min-width: 430px) calc(50vw - 25px), calc(100vw - 35px)"
    />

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
    <ul v-if="acts">
      <li
        v-for="act in acts"
        :key="act"
      >
        {{ act }}
      </li>
    </ul>
  </clickable-wrapper>
</template>

<style lang="css" scoped>
a {
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-bold);
  text-decoration: none;
}

li {
  &:hover,
  &:focus-within {
    a {
      text-decoration: underline;
    }
  }
}

.image-wrapper {
  aspect-ratio: 3 / 4;
  margin-block-end: var(--spacing-2);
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
