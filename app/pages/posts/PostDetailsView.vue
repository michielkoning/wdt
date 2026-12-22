<script lang="ts" setup>
import { CenterWrapper } from '@m11g/library'
import { SlugSchema } from '~~/shared/schemas/SlugSchema'

definePageMeta({
  name: 'post',
  validate: route => SlugSchema.safeParse(route.params.slug).success,
  i18n: {
    paths: {
      nl: '/nieuws/[slug]',
    },
  },
})

const route = useRoute()

const { data, error } = await useFetch('/api/posts/details', {
  query: {
    slug: route.params.slug,
  },
})

usePageFetchError(error)

useSeo({
  title: data.value?.title,
  description: data.value?.excerpt,
  image: data.value?.image,
  publishedAt: data.value?.publishedAt,
  modifiedAt: data.value?.modifiedAt,
})
</script>

<template>
  <div v-if="data">
    <block-wrapper>
      <center-wrapper>
        <div class="content">
          <app-image
            v-if="data.image"
            :image="data.image"
            sizes="(min-width: 768px) min(365px, calc(33vw - 15px)), calc(100vw - 35px)"
            class="featured-image"
          />
          <div>
            <h1>{{ data.title }}</h1>
            <body-text :text="data.content" />
          </div>
        </div>
      </center-wrapper>
    </block-wrapper>
    <post-list
      :exclude-id="data.id"
    />
  </div>
</template>

<style lang="css" scoped>
.content {
  display: grid;
  gap: var(--spacing-4);
  align-items: start;

  @media (--md) {
    grid-template-columns: 1fr 2fr;
  }
}
</style>
