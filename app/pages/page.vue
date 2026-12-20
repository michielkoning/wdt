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

const { data } = await useFetch('/api/page', {
  query: {
    slug: route.params.slug,
  },
})

useSeo({
  title: data.value?.title,
  description: data.value?.excerpt,
  image: data.value?.image,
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
