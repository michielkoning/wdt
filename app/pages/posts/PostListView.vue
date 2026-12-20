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
  title: () => t('news'),
  ogTitle: () => t('news'),
})
</script>

<template>
  <post-list />
</template>
