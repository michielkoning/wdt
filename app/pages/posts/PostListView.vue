<script lang="ts" setup>
definePageMeta({
  name: 'posts',
  i18n: {
    paths: {
      nl: '/nieuws',
    },
  },
})

const { t } = useI18n()

useSeoMeta({
  title: () => t('news.title'),
  ogTitle: () => t('news.title'),
})
</script>

<template>
  <post-list />
</template>
