<script lang="ts" setup>
import { CenterWrapper } from '@m11g/library'
import { SlugSchema } from '~~/shared/schemas/SlugSchema'

definePageMeta({
  name: 'page',
  validate: route => SlugSchema.safeParse(route.params.slug).success,
  i18n: {
    paths: {
      nl: '/[slug]',
    },
  },
})

const route = useRoute()

const { data, error } = await useFetch('/api/pages/details', {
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
  <block-wrapper>
    <center-wrapper
      v-if="data"
    >
      <h1>
        {{ data.title }}
      </h1>
      <body-text :text="data.content" />
      <app-pages :parent-id="data.id" />
    </center-wrapper>
  </block-wrapper>
</template>
