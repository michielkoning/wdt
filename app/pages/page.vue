<script lang="ts" setup>
import { CenterWrapper } from '@m11g/library'

definePageMeta({
  name: 'page',
  i18n: {
    paths: {
      nl: '/[slug]',
    },
  },
})

const route = useRoute()

const { data, error } = await useFetch('/api/page', {
  query: {
    slug: route.params.slug,
  },
})

useSeoMeta({
  title: () => data.value?.title,
  ogTitle: () => data.value?.title,
})
</script>

<template>
  <detail-fallback
    v-if="error"
    :status="error.statusCode"
  />
  <block-wrapper v-else-if="data">
    <center-wrapper>
      <h1>
        {{ data.title }}
      </h1>
      <body-text :text="data.content" />
      <app-pages :parent-id="data.id" />
    </center-wrapper>
  </block-wrapper>
</template>
