<script lang="ts" setup>
definePageMeta({
  name: 'home',
  i18n: {
    paths: {
      nl: '/',
    },
  },
})

const { data, error } = await useFetch('/api/pages/details', {
  query: { slug: 'home' },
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
  <div>
    <home-content
      v-if="data"
      :page="data"
    />

    <post-list variant="latest" />
    <!-- <upcoming-show /> -->
    <activity-list />
  </div>
</template>
