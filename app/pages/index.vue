<script lang="ts" setup>
definePageMeta({
  name: 'home',
  i18n: {
    paths: {
      nl: '/',
    },
  },
})

const { data, error } = await useFetch('/api/page', {
  query: {
    slug: 'home',
  },
})

usePageFetchError(error)

useSeo({
  title: data.value?.title,
  description: data.value?.excerpt,
  image: data.value?.image,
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
